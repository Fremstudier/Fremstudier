"""Add completion figures from DBH (open data, Norsk lisens for offentlige data) to lib/so-2026.json.

Usage: python3 scripts/build-quality.py <dbh707.json> <dbh347.csv>
  dbh707.json: table 707 (Gjennomføring og frafall, studieprogramnivå), grouped by
               institution, programme and normal completion year, for 2024 and 2025.
  dbh347.csv:  table 347 (Studieprogram), bulk download, for programme names.

A study only gets figures when its name matches exactly one programme at the same
school with the same number of credits, and the cohorts total at least MIN_COHORT.
"""
import csv, json, re, sys, unicodedata
from collections import defaultdict
from pathlib import Path

OUT = Path(__file__).parent.parent / "lib" / "so-2026.json"
MIN_COHORT = 15
SCHOOL = {"8232": "ahs", "1220": "aho", "8224": "dmmh", "8234": "fih", "0232": "him", "0256": "hio", "0236": "hvo", "0238": "hvl",
          "8202": "ldh", "8221": "mf", "8223": "nla", "1174": "nord", "1240": "nhh", "1260": "nih", "1173": "nmbu", "1150": "ntnu",
          "1175": "oslomet", "1301": "phs", "0217": "sa-sh", "1130": "uit", "1171": "uia", "1120": "uib", "0264": "inn", "1110": "uio",
          "1160": "uis", "1176": "usn", "8208": "vid"}
DROP = r"\b(bachelorgrad|bachelorstudium|bachelorprogram|bachelorprogrammet|bachelor|arsstudium|arsenhet|masterprogram|master|integrert|femarig|profesjonsstudium|studium|program|i|in|og|and)\b"


def norm(s):
    s = s.lower().replace("ø", "o").replace("æ", "ae").replace("å", "a")
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    s = re.sub(r"\(.*?\)", " ", s)
    s = re.sub(r"[^a-z0-9 ]+", " ", s)
    return " ".join(re.sub(DROP, " ", s).split())


def main(p707, p347):
    cohorts = defaultdict(lambda: [0, 0, 0])
    for r in json.load(open(p707, encoding="utf-8")):
        sid = SCHOOL.get(r["Institusjonskode"])
        if not sid:
            continue
        c = cohorts[(sid, r["Studieprogramkode"].strip())]
        c[0] += int(r["Startkull"] or 0)
        c[1] += int(r["Fullført normert"] or 0)
        c[2] += int(r["Frafalt"] or 0)

    wanted = {k[1] for k in cohorts}
    programmes = {}  # (school, norm name, credits) -> set of codes
    with open(p347, encoding="utf-8", newline="") as f:
        for r in csv.DictReader(f):
            code = (r["Studieprogramkode"] or "").strip()
            sid = SCHOOL.get(r["Institusjonskode"])
            if not sid or code not in wanted or (sid, code) not in cohorts:
                continue
            try:
                credits = int(float((r["Studiepoeng"] or "0").replace(",", ".")))
            except ValueError:
                continue
            programmes.setdefault((sid, norm(r["Studieprogramnavn"]), credits), set()).add(code)

    data = json.loads(OUT.read_text())
    matched = 0
    for s in data["studies"]:
        for k in ("done", "dropped", "cohort"):
            s.pop(k, None)
        codes = programmes.get((s["uni"], norm(s["name"]), round(s["yrs"] * 60)), set())
        if len(codes) != 1:
            continue
        start, done, dropped = cohorts[(s["uni"], next(iter(codes)))]
        if start < MIN_COHORT:
            continue
        s["done"] = round(100 * done / start)
        s["dropped"] = round(100 * dropped / start)
        s["cohort"] = start
        matched += 1
    OUT.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")))
    print(f"matched {matched} of {len(data['studies'])}")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
