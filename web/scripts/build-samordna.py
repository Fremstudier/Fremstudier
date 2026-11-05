"""Turn Samordna opptak's study overview into Frem's compact data file.

Usage:
  python3 scripts/build-samordna.py --fetch   # download the overview again
  python3 scripts/build-samordna.py           # rebuild lib/so-2026.json from the saved copy

Source: the search API behind sok.samordnaopptak.no (admission 18 = 2026).
Cut-offs are from admission 16 (2025), the latest the overview carries.
"""
import json, re, sys, time, unicodedata, urllib.request
from collections import Counter
from pathlib import Path

HERE = Path(__file__).parent
RAW = HERE / "so-2026-raw.json"
OUT = HERE.parent / "lib" / "so-2026.json"
ADMISSION, CUTOFF_ADMISSION = "18", 16

FIELD = {
    "Lærer- og lektorutdanning": "Lærer og lektor",
    "Medisin, odontologi, helse- og sosialfag": "Helse og sosial",
    "Teknologi, ingeniørfag og arkitektur": "Teknologi og ingeniør",
    "Samfunnsfag, psykologi": "Samfunn og psykologi",
    "Økonomi og administrasjon": "Økonomi og ledelse",
    "Språk, litteratur": "Språk og litteratur",
    "Historie, religion, idéfag": "Historie og religion",
    "Matematikk og naturfag": "Matte og naturfag",
    "Estetiske fag, kunst- og musikkfag": "Kunst og musikk",
    "Idrettsfag, kroppsøving og friluftsliv": "Idrett og friluftsliv",
    "Mediefag, bibliotekfag og journalistfag": "Media og journalistikk",
    "Informasjonsteknologi og informatikk": "IT og informatikk",
    "Pedagogiske fag": "Pedagogikk",
    "Fiskeri-, husdyr- og landbruksfag": "Landbruk og fiskeri",
    "Juridiske fag, rettsvitenskap, politi": "Jus og politi",
    "Reiselivsfag, hotellfag": "Reiseliv",
}
# Requirement codes that include Matematikk R1 (or S1 + S2), checked against
# Samordna opptak's list of requirement codes on 03.11.2026.
R1_CODES = {"MATRS", "MEROD", "REALFA", "SIVING", "REALR2", "REAR2S", "ING4R2", "REALKJ", "BIOI",
            "LÆREAL", "LÆREA2", "VETE", "HING", "MATTEK", "EN4MAT"}


def fetch():
    hits, frm = [], 0
    while True:
        body = json.dumps({"filter": [{"term": {"admission.id": ADMISSION}}], "from": frm, "size": 200,
                           "sort": [{"names.NB.keyword": {"order": "asc"}}]}).encode()
        req = urllib.request.Request("https://sok.samordnaopptak.no/api/v1/search", data=body,
                                     headers={"content-type": "application/json", "User-Agent": "Frem/0.1"})
        d = json.load(urllib.request.urlopen(req, timeout=60))
        hits += d["data"]
        frm += 200
        if frm >= d["hitsTotal"] or not d["data"]:
            break
        time.sleep(0.5)
    RAW.write_text(json.dumps(hits, ensure_ascii=False))
    print(f"fetched {len(hits)}")


def slug(s):
    s = unicodedata.normalize("NFKD", s.lower().replace("ø", "o").replace("æ", "ae").replace("å", "a"))
    return re.sub(r"[^a-z0-9]+", "-", s.encode("ascii", "ignore").decode()).strip("-")


def cutoff(h, quota):
    for q in (h.get("quotaPointLimits") or {}).get("quotas", []):
        if q["id_quota"] == quota:
            for a in q["admissionsSorted"]:
                if a["id_admission"] == CUTOFF_ADMISSION:
                    return a["pointLimit"]
    return None


def build():
    hits = [h for h in json.loads(RAW.read_text()) if not h.get("isCancelled")]
    schools, studies = {}, []
    locs = {}
    for h in hits:
        inst = h["institution"]
        sid = slug(inst["shortName"])
        schools.setdefault(sid, {"id": sid, "short": inst["shortName"], "name": inst["name"], "url": inst.get("url") or ""})
        locs.setdefault(sid, Counter())[h["teachingLocation"]["name"]] += 1
        area = (h.get("mainEducationArea") or {}).get("name")
        sem = h.get("numSemesters") or 0
        studies.append({
            "id": f"{slug(h['names']['NB'])}-{sid}-{h['studyProgrammeInstitutionCode']}",
            "name": h["names"]["NB"],
            "deg": h["studyProgrammeType"]["name"],
            "yrs": round(sem / 2, 1) if sem % 2 else sem // 2,
            "field": FIELD.get(area, "Annet"),
            "uni": sid,
            "loc": h["teachingLocation"]["name"],
            "url": h.get("url") or "",
            "soCode": h["studyProgrammeInstitutionCode"],
            "reqCode": h.get("reqCode") or "GENS",
            "math": (h.get("reqCode") or "") in R1_CODES,
            "points": cutoff(h, "ORDF"),
            "pointsOrd": cutoff(h, "ORD"),
            "places": h.get("numStudyPlaces"),
            "fee": bool(h.get("hasTuitionFee")),
            "early": bool(h.get("hasEarlyDeadline")),
            "online": bool(h.get("isOnline")),
            "partTime": not h.get("isFullTime", True),
        })
    for sid, c in locs.items():
        schools[sid]["city"] = c.most_common(1)[0][0]
        schools[sid]["campuses"] = [l for l, _ in c.most_common()]
    OUT.write_text(json.dumps({"admission": "2026", "cutoffYear": 2025, "schools": sorted(schools.values(), key=lambda s: s["name"]),
                               "studies": studies}, ensure_ascii=False, separators=(",", ":")))
    print(f"{len(studies)} studies, {len(schools)} schools -> {OUT} ({OUT.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    if "--fetch" in sys.argv:
        fetch()
    build()
