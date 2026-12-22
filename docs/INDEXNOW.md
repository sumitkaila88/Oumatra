# IndexNow for OUMATRA

The [IndexNow protocol](https://www.indexnow.org/documentation) uses a public UTF-8 text file. The filename without .txt must equal the file contents. To rotate, generate 16 random bytes as hex, replace KEY in scripts/indexnow.py and replace the matching public file in one deployment.

## Deployment

.github/workflows/indexnow.yml runs independently after a successful Vercel Production status on GitHub. No build hook, API route or extra secret is required. Only https://www.oumatra.com is crawled. The sitemap is the public allowlist. Keep private routes out of it. The script filters paths, response type, canonical links, HTML and HTTP indexing directives. Previously indexed paths that now return 404, 410, 301 or 308 are reported as removals. Simply dropping a live URL from the sitemap does not report a deletion.

The indexnow-production Actions artifact contains public URLs and SHA-256 fingerprints of server-rendered text, metadata, headings, links, image references and structured data. CSS, hydration chunks and changes to binary assets at unchanged URLs are outside this comparison. Runs are serialized. A missing or expired artifact triggers a warning and establishes a fresh baseline without sending all pages. If this happens after a long deployment gap, review changes since the previous deployment manually.

## Checks and recovery

- Run `python3 -B -m unittest discover -s scripts` for offline checks.
- Download the last artifact and run `python3 scripts/indexnow.py /path/to/pages.json` to inspect production differences without posting. A nonexistent file lists all eligible pages.
- Only for the first production submission, use a separate temporary JSON file containing an empty object (`{}`). Check the dry run and repeat with `--submit` after confirming deployment. Never reset the workflow snapshot for ordinary updates.
- Check the Actions log for HTTP 200 (received) or 202 (key verification pending). Neither guarantees indexing. HTTP 400, 403 and 422 require checking the payload, public key file and host. Transient failures and 429 responses receive bounded retries. Longer Retry-After values defer submission to a later run. Respect the wait before rerunning.
- Failed notifications leave the previous artifact intact. Rerun the failed workflow after resolving the cause or let the next production deployment catch up. Production is unaffected.
