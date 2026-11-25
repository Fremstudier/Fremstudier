#!/usr/bin/env python3
"""Rent for a one-room flat of 20 m2, by school town. Writes lib/rent.json.

SSB 09897 (predicted monthly rent, new every December) gives prices by zone, and
SSB 04859 the size of each built-up area, which decides the zone for smaller towns.
A place whose zone is not certain is left out, and the page then shows nothing for it.
"""
import json, os, sys, urllib.request

ROOT = os.path.join(os.path.dirname(__file__), "..")
API = "https://data.ssb.no/api/v0/no/table/"
SIZE = "1-roms 20 kvm"

# Zones that cover a whole town or county. Several zones become a range.
NAMED = {
    "Oslo": ["01.01", "01.02", "01.03", "01.04"], "Bergen": ["03.01", "03.02"], "Trondheim": ["04.01", "04.02"],
    "Stavanger": ["05.00"], "Kristiansand": ["06.00"], "Tromsø": ["07.00"],
    # SSB does not publish which municipalities are in which Akershus zone, so both are shown.
    **{p: ["02.01", "02.02"] for p in ("Asker", "Jessheim", "Kjeller", "Lillestrøm", "Sandvika", "Skjetten", "Ås")},
}
# Campus name -> the built-up area's code in 04859, where the name differs or is not unique.
CODES = {
    "Bø": "3081", "Førde": "5651", "Leknes": "7802", "Gran": "1676", "Fredrikstad": "0022", "Porsgrunn": "3005", "Skien": "3005",
    "Orkanger": "6621", "Sogndal": "5561", "Stjørdal": "7034", "Voss": "5132",
}
# Not one clear built-up area, or abroad.
SKIP = {
    "Austevoll", "Blæstad", "Caen, Frankrike", "Eidsborg", "Evenstad", "Hallingdal", "Hjeltnes", "Indre Østfold", "Innlandet", "Marka",
    "Meråker", "Raufoss", "Rauland", "Ryfylke", "Stord", "Tjeldsund", "Vest-Telemark Museum", "Vesterålen", "Vestfold",
}


def get(url, body=None):
    req = urllib.request.Request(url, data=json.dumps(body).encode() if body else None, headers={"Content-Type": "application/json"})
    return json.load(urllib.request.urlopen(req, timeout=60))


def variables(table):
    return {v["code"]: v for v in get(API + table)["variables"]}


def query(table, sel):
    return get(API + table, {"query": [{"code": k, "selection": {"filter": "item", "values": v}} for k, v in sel.items()], "response": {"format": "json-stat2"}})


m = variables("09897")
year = m["Tid"]["values"][-1]
size = m["AntRomBRA"]["values"][m["AntRomBRA"]["valueTexts"].index(SIZE)]
d = query("09897", {"Soner2": m["Soner2"]["values"], "AntRomBRA": [size], "ContentsCode": m["ContentsCode"]["values"], "Tid": [year]})
price = dict(zip(m["Soner2"]["values"], d["value"]))

t = variables("04859")
pop_year = t["Tid"]["values"][-1]
p = query("04859", {"TettSted": t["TettSted"]["values"], "ContentsCode": ["Bosatte"], "Tid": [pop_year]})
pop = {c: n for c, n in zip(t["TettSted"]["values"], p["value"]) if n}
name = dict(zip(t["TettSted"]["values"], t["TettSted"]["valueTexts"]))

so = json.load(open(os.path.join(ROOT, "lib/so-2026.json")))
towns = {y.strip() for s in so["schools"] for x in s["campuses"] for y in x.split("/")} | {s["city"] for s in so["schools"]}

out, unknown = {}, []
for c in sorted(towns):
    if c in SKIP:
        continue
    if c in NAMED:
        v = [price[z] for z in NAMED[c]]
        out[c] = {"low": min(v), "high": max(v)}
        continue
    hits = [CODES[c]] if c in CODES else [k for k, n in name.items() if n == c and k in pop]
    if len(hits) != 1:
        unknown.append(c)
        continue
    n = pop[hits[0]]
    zone = "20.00" if n >= 20000 else "21.00" if n >= 2000 else "22.00" if n >= 200 else None
    if zone:
        out[c] = {"low": price[zone], "high": price[zone], "like": {"20.00": "20 000 eller flere", "21.00": "2 000 til 19 999", "22.00": "200 til 1 999"}[zone]}
if any(v["low"] is None or v["high"] is None for v in out.values()):
    sys.exit("SSB mangler en pris")
json.dump({"year": int(year), "updated": d["updated"][:10], "sizes": int(pop_year), "places": out}, open(os.path.join(ROOT, "lib/rent.json"), "w"), ensure_ascii=False, indent=1)
print(len(out), "steder", year, d["updated"], "| uten treff:", unknown)
