from pathlib import Path
import json
from bs4 import BeautifulSoup

with open(str(Path(__file__).resolve().parents[1] / "scripts/raw_pages.json"), "r", encoding="utf-8") as f:
    site_data = json.load(f)

for url, html in site_data.items():
    print(f"\n==================== TEXT IN {url} ====================")
    soup = BeautifulSoup(html, "html.parser")
    for tag in ['h1', 'h2', 'h3', 'p', 'button', 'a']:
        items = soup.find_all(tag)
        if items:
            print(f"--- {tag.upper()} ({len(items)}) ---")
            for it in items[:12]:
                txt = it.get_text(" ", strip=True)
                if txt and len(txt) > 2:
                    print(f"  {txt}")
