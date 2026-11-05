#!/usr/bin/env python3
"""Writes lib/folkehogskoler.json from the school list on folkehogskole.no."""
import json, re, urllib.request
from pathlib import Path

URL = "https://www.folkehogskole.no/skoler"
OUT = Path(__file__).parent.parent / "lib" / "folkehogskoler.json"
req = urllib.request.Request(URL, headers={"User-Agent": "Mozilla/5.0 (compatible; frem-data/1.0)"})
html = urllib.request.urlopen(req, timeout=40).read().decode()
start = html.index("var schools = ") + len("var schools = ")
rows, _ = json.JSONDecoder().raw_decode(html[start:])
schools = [{
    "name": r["schoolname"].replace(" Folkehøgskole", " folkehøgskole"), "county": r.get("county") or "", "url": f"https://www.folkehogskole.no{r['url']}",
    "students": int(r["students"]) if str(r.get("students") or "").isdigit() else None, "christian": bool(r.get("christian")),
    "lines": [c["t"] for c in r.get("c", [])],
} for r in rows]
OUT.write_text(json.dumps(sorted(schools, key=lambda s: s["name"]), ensure_ascii=False, separators=(",", ":")))
print(f"{len(schools)} folkehøgskoler, {sum(len(s['lines']) for s in schools)} linjer")
