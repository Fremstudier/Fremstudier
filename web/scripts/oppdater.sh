#!/bin/sh
# Refreshes all study data for a new admission year. Before running:
#   1. In build-samordna.py and build-fagskole.py, set the new admission numbers.
#   2. In build-details.py and build-applicants.py, add the new year.
#   3. Download Samordna's Poenggrenserapporten as .csv to scripts/poenggrenser-2026.csv.
#   4. Fetch DBH tables 707, 347 and 123 (see each script) to the paths given below.
# Then: sh scripts/oppdater.sh dbh707.json dbh347.csv dbh123.json
set -e
cd "$(dirname "$0")/.."
python3 scripts/build-samordna.py --fetch
python3 scripts/build-quality.py "$1" "$2"
python3 scripts/build-details.py "$3"
python3 scripts/build-applicants.py
python3 scripts/build-cutoffs.py
python3 scripts/build-fagskole.py --fetch
python3 scripts/build-folkehogskoler.py
python3 scripts/build-rent.py
python3 scripts/build-salary.py
# New survey every other autumn; needs openpyxl (pip install openpyxl).
python3 scripts/build-barometer.py
