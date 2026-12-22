"""Tells Bing (and the other IndexNow search engines) that pages changed.

Run after a deploy is live:  python scripts/indexnow.py            (pages changed in the last 7 days)
                             python scripts/indexnow.py --all      (every page in the sitemap)
                             add --dry to only list the pages
Why: assistants that search through Bing can only quote pages Bing already knows.
The key is not a secret: it must be readable at KEY_URL to prove the site is ours.
"""
import json
import re
import sys
import urllib.request
from datetime import date, timedelta

HOST = "www.landscale.agency"
KEY = "55d78ad9d9c7d536002ebd36e5755860"
KEY_URL = f"https://{HOST}/{KEY}.txt"


def get(url: str) -> str:
    with urllib.request.urlopen(url, timeout=20) as r:
        return r.read().decode("utf-8")


def main() -> None:
    if get(KEY_URL).strip() != KEY:
        sys.exit("The key file is not live yet. Deploy first.")
    since = "" if "--all" in sys.argv else (date.today() - timedelta(days=7)).isoformat()
    urls = []
    for entry in re.findall(r"(?s)<url>(.*?)</url>", get(f"https://{HOST}/sitemap.xml")):
        loc = re.search(r"<loc>(.*?)</loc>", entry).group(1)
        mod = re.search(r"<lastmod>(.*?)</lastmod>", entry)
        if not since or (mod and mod.group(1)[:10] >= since):
            urls.append(loc)
    print("\n".join(urls) or "Nothing changed in the last 7 days.")
    if not urls or "--dry" in sys.argv:
        return
    body = json.dumps({"host": HOST, "key": KEY, "keyLocation": KEY_URL, "urlList": urls}).encode()
    req = urllib.request.Request("https://api.indexnow.org/indexnow", data=body, headers={"Content-Type": "application/json; charset=utf-8"})
    with urllib.request.urlopen(req, timeout=20) as r:
        print(f"Sent {len(urls)} pages, answer: {r.status}")


if __name__ == "__main__":
    main()
