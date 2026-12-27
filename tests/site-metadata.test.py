"""Verify the canonical URL inventory matches the published page manifest."""
import json
from html.parser import HTMLParser
from pathlib import Path
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent
ORIGIN = "https://www.aidanrc.com"


class CanonicalParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        if tag == "link" and attributes.get("rel") == "canonical":
            self.links.append(attributes.get("href"))


def canonical(path):
    parser = CanonicalParser()
    parser.feed((ROOT / path).read_text())
    return parser.links


pages = json.loads((ROOT / "generated-pages.json").read_text())
urls = [ORIGIN + "/" + page.removesuffix("index.html") for page in pages]
assert len(set(urls)) == len(pages)
for page, url in zip(pages, urls):
    assert canonical(page) == [url], (page, canonical(page))
assert canonical("home/index.html") == [ORIGIN + "/"]

ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
sitemap_urls = [loc.text for loc in ET.parse(ROOT / "sitemap.xml").findall("s:url/s:loc", ns)]
assert sitemap_urls == urls
assert ORIGIN + "/home/" not in sitemap_urls
assert (ROOT / "robots.txt").read_text().splitlines() == ["User-agent: *", "Allow: /", f"Sitemap: {ORIGIN}/sitemap.xml"]
assert (ROOT / "CNAME").read_text().strip() == "www.aidanrc.com"
print(f"PASS: {len(pages)} canonical pages, legacy homepage, sitemap, robots and CNAME")
