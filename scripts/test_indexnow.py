import unittest
from email.message import Message
from unittest.mock import patch
from urllib.error import HTTPError

import indexnow as ix


class IndexNow(unittest.TestCase):
    def test_delta(self):
        def fetch(url):
            headers = Message()
            headers["Content-Type"] = "text/html"
            if url.endswith(".xml"):
                routes = ["", "new", "modified", "meta", "header", "alias", "api/foo", "docs/private", "file.pdf"]
                entries = "".join(f"<url><loc>{ix.SITE}/{p}</loc></url>" for p in routes)
                return 200, headers, f"<urlset>{entries}</urlset>"
            if url.endswith("deleted"):
                return 410, headers, ""
            if url.endswith("header"):
                headers["X-Robots-Tag"] = "noindex"
            canonical = ix.SITE if url.endswith(("/", "alias")) else url
            html = f'<link href="{canonical}" rel="canonical"><h1>{text}</h1><script>{build}</script>'
            if url.endswith("meta"):
                html += '<meta content="NOINDEX" name="robots">'
            return 200, headers, html

        text, build = "page", "first"
        with patch.object(ix, "request", fetch):
            previous, initial = ix.scan({})
            self.assertEqual(initial, [ix.SITE + suffix for suffix in ("/", "/modified", "/new")])
            build = "second"
            self.assertEqual(ix.scan(previous)[1], [])
            previous[ix.SITE + "/deleted"] = "old"
            previous[ix.SITE + "/modified"] = "old"
            del previous[ix.SITE + "/new"]
            self.assertEqual(ix.scan(previous)[1], [ix.SITE + p for p in ("/deleted", "/modified", "/new")])

    @patch.object(ix, "request")
    def test_submission(self, request):
        ix.submit([])
        with self.assertRaises(ValueError):
            ix.submit(["https://preview.vercel.app/"])
        request.assert_not_called()
        urls = [ix.SITE + "/"]
        for code in (200, 202, 403, 422):
            request.side_effect = [(200, {}, ix.KEY), (code, {}, "")]
            if code < 300:
                ix.submit(urls)
            else:
                with self.assertRaises(RuntimeError):
                    ix.submit(urls)
            request.assert_called_with(ix.ENDPOINT, dict(host=ix.HOST, key=ix.KEY,
                                                       keyLocation=ix.KEY_URL, urlList=urls))

    @patch.object(ix.time, "sleep")
    @patch.object(ix, "build_opener")
    def test_throttle(self, opener, sleep):
        opener.return_value.open.side_effect = HTTPError(ix.ENDPOINT, 429, "", {"Retry-After": "10"}, None)
        with self.assertRaises(HTTPError):
            ix.request(ix.ENDPOINT)
        self.assertEqual(sleep.call_count, 2)
        sleep.assert_called_with(10)
