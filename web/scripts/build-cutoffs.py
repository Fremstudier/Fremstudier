#!/usr/bin/env python3
"""Adds the 2026 cut-offs to lib/so-2026.json.

Source: Samordna opptak's Poenggrenserapporten, saved as scripts/poenggrenser-2026.csv
(the report's .csv export). The study overview stops at 2025. The main round is used
as the cut-off, because it follows the overview's earlier years most closely; the
supplementary round is kept alongside. Run after build-details.py.
"""
import csv, json
from pathlib import Path

HERE = Path(__file__).parent
OUT = HERE.parent / "lib" / "so-2026.json"
QUOTA = {"Førstegangsvitnemålskvote": "first", "Ordinær kvote": "ordinary"}


def value(v):
    v = (v or "").strip().replace(",", ".")
    return float(v) if v else None


limits = {}
with open(HERE / "poenggrenser-2026.csv", encoding="utf-8", newline="") as f:
    for r in csv.DictReader(f, delimiter=";"):
        code = "".join(r["Studiekode"].split())
        limits.setdefault(code, {})[(QUOTA[r["Kvote"]], r["Opptaksrunde"])] = value(r["Poenggrense"])

cat = json.loads(OUT.read_text())
hits = 0
for s in cat["studies"]:
    c = limits.get(s["soCode"])
    if not c:
        continue
    hits += 1
    first, ordinary = c.get(("first", "Hovedopptak")), c.get(("ordinary", "Hovedopptak"))
    s["points"], s["pointsOrd"] = first, ordinary
    s["pointsSupp"] = c.get(("first", "Suppleringsopptak"))
    hist = [h for h in s.get("hist", []) if h[0] != 2026]
    if first is not None or ordinary is not None:
        hist.append([2026, first, ordinary])
    if hist:
        s["hist"] = hist
cat["cutoffYear"] = 2026
OUT.write_text(json.dumps(cat, ensure_ascii=False, separators=(",", ":")))
print(f"{hits} av {len(cat['studies'])} studier oppdatert")
