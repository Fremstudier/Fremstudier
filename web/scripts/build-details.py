#!/usr/bin/env python3
"""Adds cut-off history and the remaining Samordna fields to lib/so-2026.json.

Run after build-samordna.py and build-quality.py:
    python3 scripts/build-details.py [students.json]
students.json is DBH table 123 grouped by institution, used for student numbers.
"""
import json, re, sys
from pathlib import Path

HERE = Path(__file__).parent
RAW = HERE / "so-2026-raw.json"
OUT = HERE.parent / "lib" / "so-2026.json"
YEARS = {16: 2025, 14: 2024, 12: 2023, 10: 2022, 8: 2021}
NAMES = {
    "sámi allaskuvla / sámi university of applied sciences": "samisk høgskole",
    "uit norges arktiske universitet": "universitetet i tromsø - norges arktiske universitet",
    "dronning mauds minne høgskole for barnehagelærerutdanning": "dronning mauds minne høgskole",
    "høgskolen i molde, vitenskaplig høgskole i logistikk": "høgskolen i molde, vitenskapelig høgskole i logistikk",
}
EXTRA_QUOTAS = {"NN": "Nordnorsk kvote", "NNF": "Nordnorsk kvote", "SM": "Samisk språkkompetanse", "SMF": "Samisk språkkompetanse", "FOR": "Kvote for søkere med forkurs"}

raw = json.loads(RAW.read_text())
cat = json.loads(OUT.read_text())
by_code = {h["studyProgrammeInstitutionCode"]: h for h in raw}


def limits(h, quota):
    for q in (h.get("quotaPointLimits") or {}).get("quotas", []):
        if q["id_quota"] == quota:
            return {YEARS[a["id_admission"]]: a["pointLimit"] for a in q["admissionsSorted"] if a["id_admission"] in YEARS and a.get("pointLimit") is not None}
    return {}


def clean(text):
    text = re.sub(r"<[^>]+>", " ", text or "")
    return re.sub(r"\s+", " ", text).strip()


hits = 0
for s in cat["studies"]:
    h = by_code.get(s["soCode"])
    if not h:
        continue
    hits += 1
    first, ordinary = limits(h, "ORDF"), limits(h, "ORD")
    hist = [[y, first.get(y), ordinary.get(y)] for y in sorted(YEARS.values()) if y in first or y in ordinary]
    if hist:
        s["hist"] = hist
    if h.get("tags"):
        s["tags"] = h["tags"]
    s["credits"] = h.get("numCredits")
    s["county"] = (h.get("teachingLocation") or {}).get("municipality", {}).get("countyName")
    s["start"] = h.get("startMonth")
    if clean(h.get("additionalInformation")):
        s["note"] = clean(h["additionalInformation"])
    if h.get("isBlendedLearning"):
        s["blended"] = True
    if h.get("isNew"):
        s["isNew"] = True
    if h.get("genderPoints"):
        s["gender"] = h["genderPoints"]
    quotas = sorted({EXTRA_QUOTAS[q] for q in h.get("quotas", []) if q in EXTRA_QUOTAS})
    if quotas:
        s["quotas"] = quotas

inst = {h["institution"]["shortName"]: h["institution"] for h in raw}
students = {}
if len(sys.argv) > 1:
    for r in json.loads(Path(sys.argv[1]).read_text()):
        students[r["Institusjonsnavn"].strip().lower().replace("–", "-")] = int(float(r["Antall totalt"]))
for s in cat["schools"]:
    i = inst.get(s["short"])
    if i:
        s["email"] = i.get("email") or ""
        s["phone"] = i.get("phone") or ""
    name = s["name"].lower().replace("–", "-")
    if NAMES.get(name, name) in students:
        s["students"] = students[NAMES.get(name, name)]

OUT.write_text(json.dumps(cat, ensure_ascii=False, separators=(",", ":")))
print(f"{hits} av {len(cat['studies'])} studier, {sum(1 for s in cat['studies'] if 'hist' in s)} med historikk, {sum(1 for s in cat['schools'] if 'students' in s)} skoler med studenttall")
