#!/usr/bin/env python3
"""Adds fagskole studies to lib/so-2026.json, from Samordna opptak's search API.

    python3 scripts/build-fagskole.py [--fetch]

Fagskoler have no cut-offs in Samordna's data. Safe to run again: it replaces earlier
fagskole rows. Run after the other build scripts.
"""
import json, re, sys, unicodedata, urllib.request
from collections import Counter
from pathlib import Path

HERE = Path(__file__).parent
RAW = HERE / "fs-2026-raw.json"
OUT = HERE.parent / "lib" / "so-2026.json"
API = "https://sok.samordnaopptak.no/api/v1/search"
ADMISSION = "19"
FIELD = {
    "Teknologiske fag": "Teknologi og ingeniør", "Helsefag": "Helse og sosial", "Økonomisk-administrative fag": "Økonomi og ledelse",
    "Informasjonsteknologi": "IT og informatikk", "Pedagogiske fag": "Pedagogikk", "Land- og havbruk": "Landbruk og fiskeri",
    "Matfag": "Reiseliv", "Reiseliv": "Reiseliv", "Estetiske fag": "Kunst og musikk", "Mediefag": "Media og journalistikk",
}


def slug(s):
    s = unicodedata.normalize("NFKD", s.lower().replace("ø", "o").replace("æ", "ae").replace("å", "a"))
    return re.sub(r"[^a-z0-9]+", "-", s.encode("ascii", "ignore").decode()).strip("-")


def fetch():
    rows, start = [], 0
    while True:
        body = json.dumps({"filter": [{"term": {"admission.id": ADMISSION}}], "from": start, "size": 200, "sort": [{"names.NB.keyword": {"order": "asc"}}]}).encode()
        d = json.load(urllib.request.urlopen(urllib.request.Request(API, data=body, headers={"Content-Type": "application/json"}), timeout=60))
        rows += d["data"]
        start += 200
        if start >= d["hitsTotal"]:
            break
    RAW.write_text(json.dumps(rows, ensure_ascii=False, separators=(",", ":")))


if "--fetch" in sys.argv:
    fetch()

rows = [h for h in json.loads(RAW.read_text()) if not h.get("isCancelled")]
cat = json.loads(OUT.read_text())
cat["studies"] = [s for s in cat["studies"] if s["deg"] != "Fagskole"]
cat["schools"] = [s for s in cat["schools"] if s.get("kind") != "fagskole"]
known = {s["short"]: s["id"] for s in cat["schools"]}
locs, schools = {}, {}
for h in rows:
    i = h["institution"]
    sid = known.get(i["shortName"]) or f"fs-{slug(i['shortName'])}"
    loc = h["teachingLocation"]["name"]
    if i["shortName"] not in known:
        schools.setdefault(sid, {"id": sid, "short": i["shortName"], "name": i["name"], "url": i.get("url") or "", "kind": "fagskole",
                                 "email": i.get("email") or "", "phone": i.get("phone") or ""})
        locs.setdefault(sid, Counter())[loc] += 1
    sem = h.get("numSemesters") or 2
    extra = (h.get("additionalInformation") or "").strip()
    s = {
        "id": f"{slug(h['names']['NB'])}-{sid}-{h['id']}", "name": h["names"]["NB"].strip(), "deg": "Fagskole",
        "yrs": round(sem / 2, 1) if sem % 2 else sem // 2, "field": FIELD.get(h.get("kategoriNavn1"), "Annet"), "uni": sid, "loc": loc,
        "url": h.get("url") or "", "soCode": h["studyProgrammeInstitutionCode"], "reqCode": h.get("reqCode") or "", "math": False,
        "points": None, "pointsOrd": None, "places": h.get("numStudyPlaces"), "fee": bool(h.get("hasTuitionFee")), "early": bool(h.get("hasEarlyDeadline")),
        "online": bool(h.get("isOnline")), "partTime": not h.get("isFullTime", True), "tags": h.get("tags") or [], "credits": h.get("numCredits"),
        "county": (h.get("teachingLocation") or {}).get("municipality", {}).get("countyName"), "start": h.get("startMonth"),
    }
    if h.get("isBlendedLearning"):
        s["blended"] = True
    if extra:
        s["note"] = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", extra)).strip()
    cat["studies"].append(s)
ids = [s["id"] for s in cat["studies"]]
assert len(ids) == len(set(ids)), "Studie-id-ene må være unike"
for sid, c in locs.items():
    schools[sid]["city"] = c.most_common(1)[0][0]
    schools[sid]["campuses"] = [l for l, _ in c.most_common()]
cat["schools"] = sorted([*cat["schools"], *schools.values()], key=lambda s: s["name"])
OUT.write_text(json.dumps(cat, ensure_ascii=False, separators=(",", ":")))
print(f"{len(rows)} fagskolestudier ved {len(schools)} fagskoler")
