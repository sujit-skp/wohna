from pathlib import Path
import urllib.request
import re

headers = {'User-Agent': 'Mozilla/5.0'}
html = open(str(Path(__file__).resolve().parents[1] / "scripts/raw_pages.json"), "r", encoding="utf-8").read()

# Look for favicon or logo paths in the html
favs = re.findall(r'href=["\']([^"\']*(?:favicon|icon|logo|apple-touch)[^"\']*)["\']', html)
print("Icons/Favs:", favs)

# Also check for svg strings in js chunks
scripts = re.findall(r'src=["\']([^"\']+\.js)["\']', html)
for s in scripts:
    if 'layout' in s or 'header' in s or 'nav' in s or 'main' in s:
        url = "https://www.wohna.eu" + s if s.startswith('/') else s
        try:
            req = urllib.request.Request(url, headers=headers)
            with urllib.request.urlopen(req, timeout=5) as r:
                c = r.read().decode('utf-8')
                if 'wohna' in c.lower() and '<svg' in c.lower():
                    print("Found SVG in script:", s)
                    # find svg tag
                    for svg_m in re.findall(r'<svg[^>]*>.*?</svg>', c):
                        if 'wohna' in svg_m.lower() or 'logo' in svg_m.lower():
                            print("SVG match:", svg_m[:300])
        except Exception as e:
            pass
