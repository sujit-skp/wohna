from pathlib import Path
import json
import re
from bs4 import BeautifulSoup
import urllib.parse

with open(str(Path(__file__).resolve().parents[1] / "scripts/raw_pages.json"), "r", encoding="utf-8") as f:
    site_data = json.load(f)

for url, html in site_data.items():
    print(f"\n==================== {url} ====================")
    soup = BeautifulSoup(html, "html.parser")
    
    # Title & Meta
    title = soup.title.string if soup.title else "No title"
    desc = soup.find("meta", attrs={"name": "description"})
    desc_content = desc["content"] if desc else "No description"
    print("TITLE:", title)
    print("META DESC:", desc_content)
    
    # Headings
    h1s = [h.get_text(strip=True) for h in soup.find_all("h1")]
    h2s = [h.get_text(strip=True) for h in soup.find_all("h2")]
    h3s = [h.get_text(strip=True) for h in soup.find_all("h3")]
    print("H1:", h1s)
    print("H2:", h2s[:8])
    print("H3:", h3s[:8])
    
    # Images / SVGs
    imgs = []
    for img in soup.find_all("img"):
        src = img.get("src", "")
        alt = img.get("alt", "")
        if src:
            imgs.append((src, alt))
    print(f"Images count: {len(imgs)}")
    for src, alt in imgs[:10]:
        print(f"  img: {src} (alt: {alt})")

print("\nParsing complete.")
