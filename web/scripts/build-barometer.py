#!/usr/bin/env python3
"""What a week on each study looks like, from Studiebarometeret. Writes lib/barometer.json.

Usage: python3 scripts/build-barometer.py [programfil.xlsx]
Without a file it downloads the programme file HK-dir publishes on
https://hkdir.no/studiebarometeret/studiebarometeret-for-universiteter-og-hoyskoler
Needs openpyxl. The survey runs every other autumn; set URL and YEAR for the next one.

A study gets figures only when its name matches one surveyed programme at the same
school with the same credits (the place decides between several), and HK-dir shows
the programme publicly (terskel = 1).
Cite: Direktoratet for høyere utdanning og kompetanse. (2026). Studiebarometeret 2025, programdata (versjon 1) [datasett].
"""
import json, re, sys, tempfile, unicodedata, urllib.request
from pathlib import Path

import openpyxl

HERE = Path(__file__).parent
SO = HERE.parent / "lib" / "so-2026.json"
OUT = HERE.parent / "lib" / "barometer.json"
URL = "https://cdn.sanity.io/files/dc7vqrwe/production/ddd35fc2c586a9952b1f7be8b4dba7ffbe0f12b0.xlsx"
YEAR = 2025
SCHOOL = {"8232": "ahs", "1220": "aho", "8224": "dmmh", "8234": "fih", "0232": "him", "0256": "hio", "0236": "hvo", "0238": "hvl",
          "8202": "ldh", "8221": "mf", "8223": "nla", "1174": "nord", "1240": "nhh", "1260": "nih", "1173": "nmbu", "1150": "ntnu",
          "1175": "oslomet", "1301": "phs", "0217": "sa-sh", "1130": "uit", "1171": "uia", "1120": "uib", "0264": "inn", "1110": "uio",
          "1160": "uis", "1176": "usn", "8208": "vid"}
DROP = {"bachelorgrad", "bachelorstudium", "bachelorprogram", "bachelorprogrammet", "bachelor", "arsstudium", "arsenhet", "masterprogram", "master",
        "integrert", "femarig", "profesjonsstudium", "studium", "program", "nettstudium", "nettbasert", "deltid", "heltid", "samlingsbasert", "fleksibel",
        "i", "in", "og", "and", "for", "med", "trinn", "ingenior", "ingeniorfag", "sivilingenior", "utdanning", "studieretning", "retning"}
PLACE = {"kjeller": "lillestrom"}
# Hours per week, the share of the study that is placement, and how students rate it (1 to 5)
FIELDS = {"class": "tidsbruk_laerakt_14", "self": "tidsbruk_egeninns_14", "job": "tidsbruk_arbeid_14", "placement": "pc_praksDBH",
          "overall": "overord_altialt_13", "social": "miljo_sosial_13", "teaching": "indeks_underv_18", "feedback": "indeks_tilbveil_16", "work": "indeks_yrkrel_19"}


def norm(s):
    """The words that name the subject, in any order: "Ingeniør, maskin" and
    "Maskin - bachelor i ingeniørfag" both become {maskin}."""
    s = str(s).lower().replace("ø", "o").replace("æ", "ae").replace("å", "a")
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    s = re.sub(r"\((\d+)-arig\)|\(.*?(nett|deltid|samling).*?\)", " ", s)
    s = re.sub(r"(\w{4,}?)utdanning(en)?\b", r"\1", s)
    s = re.sub(r"[^a-z0-9 ]+", " ", s)
    return " ".join(sorted(set(w for w in s.split() if w not in DROP)))


def mode(name):
    n = str(name).lower()
    return ("deltid" in n, "nett" in n or "samling" in n)


def rows(path):
    sheet = openpyxl.load_workbook(path, read_only=True, data_only=True).worksheets[0]
    it = sheet.iter_rows(values_only=True)
    head = list(next(it))
    for r in it:
        yield dict(zip(head, r))


def main(path=None):
    if not path:
        path = Path(tempfile.mkdtemp()) / "programfil.xlsx"
        urllib.request.urlretrieve(URL, path)
    progs = {}
    shown = []
    for r in rows(path):
        sid = SCHOOL.get(str(r["instnr"]).zfill(4))
        if not sid:
            continue
        try:
            credits = int(float(r["stupoeng_DBH"]))
        except (TypeError, ValueError):
            continue
        progs.setdefault((sid, norm(r["studiepgm_navn"]), credits), []).append(r)
        if r["terskel"] == 1:
            shown.append(r)

    def num(v):
        return None if v in (None, "", 9999) else float(v)

    # The national middle of each figure, among the programmes HK-dir shows
    middle = {}
    for k, col in FIELDS.items():
        vals = sorted(x for x in (num(r[col]) for r in shown) if x is not None)
        middle[k] = round(vals[len(vals) // 2], 1) if vals else None

    so = json.loads(SO.read_text())
    out, matched = {}, 0
    for s in so["studies"]:
        credits = s.get("credits") or round(s["yrs"] * 60)
        cands = progs.get((s["uni"], norm(s["name"]), credits), [])
        if len(cands) > 1:
            place = PLACE.get(norm(s["loc"] or ""), norm(s["loc"] or ""))
            # Several places teach it: only the one in the same place counts.
            cands = [r for r in cands if norm(r["studiested"] or "") == place]
        if len(cands) > 1:
            want = (bool(s.get("partTime")), bool(s.get("online") or s.get("blended")))
            cands = [r for r in cands if mode(r["studiepgm_navn"]) == want] or cands
        if len(cands) > 1 and len({tuple(r[c] for c in FIELDS.values()) for r in cands}) == 1:
            cands = cands[:1]
        # Full time and part time, campus and online are different weeks: they must agree.
        want = (bool(s.get("partTime")), bool(s.get("online") or s.get("blended")))
        if len(cands) == 1 and mode(cands[0]["studiepgm_navn"]) != want and any(mode(cands[0]["studiepgm_navn"])):
            continue
        if len(cands) != 1 or cands[0]["terskel"] != 1:
            continue
        r = cands[0]
        fig = {k: num(r[col]) for k, col in FIELDS.items()}
        if fig["class"] is None or fig["self"] is None:
            continue
        out[s["id"]] = {k: (round(v, 1) if v is not None else None) for k, v in fig.items()} | {"n": int(r["end_utvalg"] or 0), "merged": r["aggregerte_data"] == 1}
        matched += 1
    OUT.write_text(json.dumps({"year": YEAR, "middle": middle, "studies": out}, ensure_ascii=False, separators=(",", ":")))
    print(f"{matched} av {len(so['studies'])} studier fikk tall; snitt: {middle}")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else None)
