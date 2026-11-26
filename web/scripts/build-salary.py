#!/usr/bin/env python3
"""Monthly pay and number of jobs for the jobs on Frem, from SSB 11418. Writes lib/salary.json.

Every job points at the SSB occupation groups that cover it. The page shows the group's
own name, so a reader sees when the group is wider than the job. Run every February.
"""
import json, os, re, sys, urllib.request

ROOT = os.path.join(os.path.dirname(__file__), "..")
API = "https://data.ssb.no/api/v0/no/table/11418"

# Career slug -> STYRK-08 codes, the closest first. Jobs with several are examples.
JOBS = {
    "lege": ["2211", "2212"], "psykiater": ["2212"], "psykolog": ["2634"], "sykepleier": ["2223", "2221"], "jordmor": ["2222"],
    "tannlege": ["2261"], "veterinaer": ["2250"], "dyrepleier": ["3240"], "farmasoyt": ["2262"], "fysioterapeut": ["2264"],
    "ergoterapeut": ["2267"], "bioingenior": ["3212"], "radiograf": ["3211"], "paramedisiner": ["3258"], "vernepleier": ["2224"],
    "sosionom": ["2635"], "barnevernspedagog": ["2635"], "laerer": ["2341"], "lektor": ["2330"], "barnehagelaerer": ["2342"],
    "politi": ["3355"], "advokat": ["2611"], "dommer": ["2612"], "okonom": ["2413", "2412"], "sivilokonom": ["2413", "2412"],
    "revisor": ["2411"], "ingenior": ["3112", "3113", "3115"], "sivilingenior": ["2142", "2144", "2151"], "arkitekt": ["2161"],
    "utvikler": ["2512", "2514"], "spillutvikler": ["2513"], "animator": ["2166"], "regissor": ["2654"], "skuespiller": ["2655"],
    "musiker": ["2652"], "journalist": ["2642"], "designer": ["2166", "2163"], "kriminolog": ["2632"], "geolog": ["2114"],
    "biolog": ["2131"], "meteorolog": ["2112"], "naturforvalter": ["2133"], "agronom": ["2132"], "trener": ["3422"],
    "optiker": ["3254"], "bibliotekar": ["2622"], "kaptein": ["3152"], "pilot": ["3153"], "brannkonstabel": ["5411"], "kokk": ["5120"],
}


def get(body=None):
    req = urllib.request.Request(API, data=json.dumps(body).encode() if body else None, headers={"Content-Type": "application/json"})
    return json.load(urllib.request.urlopen(req, timeout=60))


slugs = re.findall(r'\{ slug: "([^"]+)", title:', open(os.path.join(ROOT, "lib/careers.ts")).read())
if set(slugs) != set(JOBS):
    sys.exit(f"Yrker uten kode: {set(slugs) ^ set(JOBS)}")

v = {x["code"]: x for x in get()["variables"]}
names = dict(zip(v["Yrke"]["values"], v["Yrke"]["valueTexts"]))
year = v["Tid"]["values"][-1]
alle = next(k for k, n in names.items() if n == "Alle yrker")
codes = [alle] + sorted({c for cs in JOBS.values() for c in cs})
missing = [c for c in codes if c not in names]
if missing:
    sys.exit(f"Koder SSB ikke har: {missing}")
METHODS = {"median": "01", "low": "051", "high": "061", "jobs": "10"}
sel = {"MaaleMetode": list(METHODS.values()), "Yrke": codes, "Sektor": ["ALLE"], "Kjonn": ["0"], "AvtaltVanlig": ["0"], "ContentsCode": ["Manedslonn"], "Tid": [year]}
d = get({"query": [{"code": k, "selection": {"filter": "item", "values": x}} for k, x in sel.items()], "response": {"format": "json-stat2"}})
order = {dim: list(d["dimension"][dim]["category"]["index"]) if isinstance(d["dimension"][dim]["category"]["index"], list) else sorted(d["dimension"][dim]["category"]["index"], key=d["dimension"][dim]["category"]["index"].get) for dim in ("MaaleMetode", "Yrke")}
assert d["id"][:2] == ["MaaleMetode", "Yrke"] and d["size"][2:] == [1, 1, 1, 1, 1]
n = len(order["Yrke"])
cell = lambda m, c: d["value"][order["MaaleMetode"].index(METHODS[m]) * n + order["Yrke"].index(c)]
groups = {}
for c in codes:
    if cell("median", c) is None:
        print("uten tall:", c, names[c])
        continue
    groups[c] = {"name": names[c], "median": cell("median", c), "low": cell("low", c), "high": cell("high", c), "jobs": cell("jobs", c)}
jobs = {s: [c for c in cs if c in groups] for s, cs in JOBS.items()}
out = {"year": int(year), "updated": d["updated"][:10], "all": groups.pop(alle)["median"], "groups": groups, "jobs": {s: cs for s, cs in jobs.items() if cs}}
json.dump(out, open(os.path.join(ROOT, "lib/salary.json"), "w"), ensure_ascii=False, indent=1)
print(year, d["updated"], "alle:", out["all"], len(out["jobs"]), "yrker")
for s, cs in jobs.items():
    print(f"  {s}:", "; ".join(f"{groups[c]['name']} {groups[c]['low']}-{groups[c]['median']}-{groups[c]['high']}" for c in cs) or "INGEN")
