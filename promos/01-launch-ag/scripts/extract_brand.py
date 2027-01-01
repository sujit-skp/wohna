from pathlib import Path
import json
from bs4 import BeautifulSoup

with open(str(Path(__file__).resolve().parents[1] / "scripts/raw_pages.json"), "r", encoding="utf-8") as f:
    site_data = json.load(f)

html = site_data['https://www.wohna.eu/']
soup = BeautifulSoup(html, "html.parser")

svgs = soup.find_all("svg")
print(f"Total SVGs on homepage: {len(svgs)}")
for i, s in enumerate(svgs):
    classes = s.get("class", [])
    parent = s.parent.name
    print(f"SVG {i}: parent<{parent}> class={classes} viewbox={s.get('viewBox')} width={s.get('width')} height={s.get('height')}")

# Look for Wohna brand logo / text mark
header = soup.find("header") or soup.find("nav")
if header:
    print("\nHeader/Nav HTML:\n", header.prettify()[:1000])
