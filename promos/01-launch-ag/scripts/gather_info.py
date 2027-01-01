from pathlib import Path
import urllib.request
import re
import json
import os

headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'}

urls = [
    'https://www.wohna.eu/',
    'https://www.wohna.eu/for-providers',
    'https://www.wohna.eu/faqs'
]

site_data = {}

for url in urls:
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req, timeout=10) as response:
            html = response.read().decode('utf-8')
            site_data[url] = html
            print(f"Fetched {url} - {len(html)} bytes")
    except Exception as e:
        print(f"Error fetching {url}: {e}")

out_path = str(Path(__file__).resolve().parents[1] / "scripts/raw_pages.json")
with open(out_path, "w", encoding="utf-8") as f:
    json.dump(site_data, f)
print("Saved raw pages.")
