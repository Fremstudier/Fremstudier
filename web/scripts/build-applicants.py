#!/usr/bin/env python3
"""Adds applicant figures per study, 2021–2026, to lib/so-2026.json.

Source: Samordna opptak's own table on hkdir.no/sokertall-fra-samordna-opptak-til-nedlasting.
Run after build-details.py:
    python3 scripts/build-applicants.py [saved-table.html]
"""
import json, re, sys, urllib.request
from pathlib import Path

URL = "https://sokertallrapport.samordnaopptak.no/2026/figurer/side_0_grunntabeller_hoved/tabeller/grunndata_tabell_2_uhg_hoved_26.html"
OUT = Path(__file__).parent.parent / "lib" / "so-2026.json"
YEARS = ["2021", "2022", "2023", "2024", "2025", "2026"]
KEYS = {"Alle søkere": "all", "Førstevalgssøkere": "first", "Studieplasser": "places", "Antall kvalifiserte": "qualified", "Antall tilbud": "offers"}


def number(v):
    v = re.sub(r"[^\d]", "", str(v or ""))
    return int(v) if v else None


html = Path(sys.argv[1]).read_text(errors="ignore") if len(sys.argv) > 1 else urllib.request.urlopen(URL, timeout=90).read().decode()
start = html.index("const allData = ") + len("const allData = ")
table, _ = json.JSONDecoder().raw_decode(html[start:])
rows = table["default"]

codes = {}
for r in rows:
    k = r["Nøkkeltall"]
    code = r["Studie- kode"].strip()
    c = codes.setdefault(code, {})
    if k in KEYS:
        c[KEYS[k]] = [number(r.get(y)) for y in YEARS]
    elif k.startswith("Førstevalgssøkere (kvinner)"):
        c["women"] = r.get("2026")

cat = json.loads(OUT.read_text())
hits = 0
for s in cat["studies"]:
    c = codes.get(s["soCode"])
    s.pop("apps", None)
    s.pop("women", None)
    if not c:
        continue
    apps = []
    for i, y in enumerate(YEARS):
        row = [c.get(k, [None] * 6)[i] for k in ("all", "first", "places", "qualified", "offers")]
        if any(v is not None for v in row):
            apps.append([int(y), *row])
    if apps:
        s["apps"] = apps
        hits += 1
    w = number((c.get("women") or "").split(",")[0]) if c.get("women") else None
    if w is not None:
        s["women"] = w
OUT.write_text(json.dumps(cat, ensure_ascii=False, separators=(",", ":")))
print(f"{hits} av {len(cat['studies'])} studier har søkertall ({len(codes)} i kilden)")
