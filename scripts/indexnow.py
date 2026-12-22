"""Compare public production pages and notify IndexNow after a Vercel deployment."""
import argparse
import hashlib
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import time
from urllib.error import HTTPError, URLError
from urllib.request import build_opener, HTTPRedirectHandler, Request
from xml.etree import ElementTree

HOST = "www.oumatra.com"
SITE = "https://" + HOST
KEY = "e6f46e29c7cf18cc2fc95ef39a784a2d"
KEY_URL = f"{SITE}/{KEY}.txt"
ENDPOINT = "https://api.indexnow.org/indexnow"
BLOCK = re.compile(r"\b(noindex|none)\b", re.I)


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


def request(url, payload=None):
    req = Request(url, headers={"User-Agent": "Oumatra-IndexNow/1.0"})
    if payload:
        req.data = json.dumps(payload).encode()
        req.add_header("Content-Type", "application/json; charset=utf-8")
    for attempt in range(3):
        delay = 2 ** (attempt + 1)
        try:
            with build_opener(NoRedirect).open(req, timeout=15) as response:
                return response.status, response.headers, response.read().decode()
        except HTTPError as error:
            if error.code != 429 and error.code < 500:
                return error.code, error.headers, ""
            retry = error.headers.get("Retry-After")
            if retry:
                if not retry.isdigit() or int(retry) > 30:
                    raise
                delay = max(delay, int(retry))
            elif error.code == 429:
                delay = 30
            if attempt == 2:
                raise
            print(f"HTTP {error.code}, retrying in {delay}s")
        except (URLError, TimeoutError, ConnectionError):
            if attempt == 2:
                raise
        time.sleep(delay)


class Page(HTMLParser):
    """Fingerprint searchable HTML, excluding Next.js chunks and hydration data."""
    def __init__(self):
        super().__init__()
        self.parts = []
        self.canonical = None
        self.blocked = False
        self.ignore = False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in ("script", "style"):
            self.ignore = a.get("type") != "application/ld+json"
        elif tag == "link" and a.get("rel") == "canonical":
            self.canonical = SITE + "/" if a.get("href") == SITE else a.get("href")
        elif tag == "meta":
            name = (a.get("name") or a.get("property") or "").lower()
            value = a.get("content") or ""
            if name in ("robots", "bingbot", "googlebot") and BLOCK.search(value):
                self.blocked = True
            self.parts.append((name, value))
        elif tag in ("a", "img", "source", "video", "h1", "h2", "h3", "h4", "h5", "h6"):
            self.parts.append((tag, a.get("href"), a.get("src"), a.get("alt"), a.get("srcset")))

    def handle_endtag(self, tag):
        if tag in ("script", "style"):
            self.ignore = False

    def handle_data(self, data):
        if not self.ignore and data.strip():
            self.parts.append(" ".join(data.split()))


def public(url):
    # Only clean OUMATRA page slugs, never files, parameters or infrastructure.
    return bool(re.fullmatch(re.escape(SITE) + r"/(?:[a-z0-9-]+(?:/[a-z0-9-]+)*)?", url)
                and not set(url[len(SITE):].split("/")) &
                {"api", "docs", "internal", "private", "admin", "preview", "rfp", "founder", "artifacts"})


def scan(previous):
    status, _, xml = request(SITE + "/sitemap.xml")
    if status != 200:
        raise RuntimeError(f"Sitemap HTTP {status}")
    urls = {item.text for item in ElementTree.fromstring(xml).findall("{*}url/{*}loc")
            if item.text and public(item.text)}
    if SITE + "/" not in urls:
        raise RuntimeError("Missing production sitemap homepage")
    current, changes = {}, []
    for url in sorted(urls | {u for u in previous if public(u)}):
        status, headers, html = request(url)
        if status in (404, 410, 301, 308):
            if url in previous:
                changes.append(url)
            continue
        if status != 200:
            raise RuntimeError(f"{url} returned HTTP {status}")
        if url not in urls or headers.get_content_type() != "text/html":
            continue
        page = Page()
        page.feed(html)
        if page.blocked or any(BLOCK.search(v) for v in headers.get_all("X-Robots-Tag", [])):
            continue
        if page.canonical != url:
            continue
        current[url] = hashlib.sha256(json.dumps(page.parts).encode()).hexdigest()
        if previous.get(url) != current[url]:
            changes.append(url)
    if SITE + "/" not in current:
        raise RuntimeError("Production homepage is not indexable")
    return current, changes


def submit(urls):
    if not urls:
        print("No public URL changes")
        return
    if len(urls) > 10000 or not all(map(public, urls)):
        raise ValueError("Invalid URL batch")
    status, _, value = request(KEY_URL)
    if status != 200 or value != KEY:
        raise RuntimeError(f"Production key verification failed (HTTP {status})")
    status, _, _ = request(ENDPOINT, {"host": HOST, "key": KEY, "keyLocation": KEY_URL, "urlList": urls})
    if status not in (200, 202):
        raise RuntimeError(f"IndexNow HTTP {status}. Check request, key and URL ownership.")
    print(f"IndexNow HTTP {status} for {len(urls)} URLs", "pending key validation" if status == 202 else "received")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("snapshot", type=Path)
    parser.add_argument("--submit", action="store_true")
    args = parser.parse_args()
    previous = json.loads(args.snapshot.read_text()) if args.snapshot.exists() else None
    snapshot, changed = scan(previous or {})
    print(f"{len(snapshot)} public pages. Candidates:", *changed, sep="\n")
    if args.submit:
        if previous is None:
            print("::warning::No snapshot found. Establishing baseline without a bulk submission.")
        else:
            submit(changed)
        args.snapshot.write_text(json.dumps(snapshot, indent=2))
