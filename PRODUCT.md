# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Norwegian teenagers, often 16–19 and frequently under 18, choosing what and where to study, and their parents or guardians. Changed 2026-11-03: Frem covers Norwegian universities as well as studies abroad; version 1 covers Norway and the USA, for Norwegian applicants only. Teens browse mostly on their phones; parents often check cost and trust on a laptop.

## Product Purpose
Frem helps young Norwegians find out what they can become, where they can study it (in Norway or abroad), what it costs, how much Lånekassen covers and how much can become a grant, and whether their grades are good enough. Users find **studies** first (not only universities), see requirements, deadlines and costs with a source, and check their grades against each requirement. Later: sport and college recruitment (contact with coaches and agents), study and career choice, and a personal profile called "Min Frem". Tagline: "Discover what you can become".

## Positioning
A free, source-backed guide where the order of results can never be bought, and a grade check that speaks the Norwegian school system (snitt from videregående, Matematikk R1, Lånekassen). No neighbouring product combines verified sources, equal ranking and a requirement-by-requirement grade check for Norwegian applicants.

## Operating Context
Search and browse by subject area, compare US programmes, read requirements with source and verification date, check grade average and subjects, look up Lånekassen support, then apply directly with the school. Applying happens outside Frem.

## Capabilities and Constraints
- Free for students and parents; revenue comes from schools.
- Paid visibility can never affect the order of search results or lists. Lists sort A–Å or by the user's own filters. Paid placements are always clearly labelled.
- Every fact about a school or programme carries a source and a verification date (`last_verified_at`). Without a source it cannot be published. Stale facts are never shown as confirmed.
- The grade check is guidance, not an admission decision. Each requirement has three states: met, not met, cannot be assessed. State is always shown with icon and word, never colour alone.
- GDPR and children's privacy from day one: minimal data, no sale of personal data, no ad tracking, guardian consent under the age limit, EU hosting. No login required to explore. No Google Analytics.
- Stack: Next.js (App Router, TypeScript) in `web/`; Supabase (Postgres, Auth, RLS) in an EU region planned; schema in `handoff/db/0001_foundation.sql`.
- Undecided: trademark check for "Frem", who verifies data, pilot size (3–5 universities, later 30–50), data controller, age limit and guardian consent, original vector logo, illustrator and real campus photos.

## Brand Commitments
- Name: Frem. Interface language: Norwegian bokmål. Tone: direct, warm, concrete; convince that studying abroad is exciting without promising anything.
- Binding (confirmed 2026-11-03): the painted, illustrated landscape with parallax and the Norway–USA flight path drawn on scroll. Illustrations are painted in warm earth tones; current SVG art is a placeholder for a real illustrator. Do not copy anyone's style or figures.
- Released (confirmed 2026-11-03): typeface, off-white ground, the single green accent and 0–2px corners are no longer pinned; the user found the result too "AI-looking" and opened these for redesign. Never Inter, Geist or Space Grotesk.
- Changed again (confirmed 2026-11-03): the blues are replaced by light greens.
- Changed again (asked for 2026-11-23): the interface greens become dark oranges. Nature in the 3D worlds and drawings stays green.
- Typeface (confirmed 2026-11-03): Hanken Grotesk for everything, thin and sharp in the spirit of Apple's website. (Until 2026-11-24 the front page's main headline was set in Playfair Display.) Inter stays excluded.
- Earlier (2026-11-03): blue was wanted. The user asked for Apple-like minimalism, several shades of blue, and no yellow or red; too much information at once felt overwhelming.
- Banned "AI tells" (user's list): hard gradients, lucide-style icons, pure white background, rainbow colours, drop shadows, three feature cards in a row, emojis, liquid glass, em dashes, coloured left stripe, fake reviews, bento grids, terminal windows, "it's not X, it's Y" sentences, rounded corners, purple and black, glowing orbs, dot grids, sparkle icons, animated arrows, hover animations, neon, dull pastels, monospace as decoration, uppercase wide-tracked labels as decoration.
- Respect `prefers-reduced-motion`.

## Evidence on Hand
- Full Norwegian catalogue (2026-11-03): all 1369 active university and college studies at 27 schools in Samordna opptak's 2026 overview, with 2025 cut-offs, requirement codes and study places, in `web/lib/so-2026.json` (built by `web/scripts/build-samordna.py`). Hand-written study texts exist for 12 studies only; the rest show facts and link to the school.
- Completion (2026-11-04): share finishing on normal time and share dropping out from DBH table 707 (cohorts due 2024 and 2025), matched to 478 of 1369 studies by school, name and credits (`web/scripts/build-quality.py`, cohorts of at least 15). Rebuilding the catalogue wipes these, so rerun the script. Studiebarometeret is not in Frem: studiebarometeret.no resolved to a private address and could not be reached.
- Grades (2026-11-04): typed grades follow the visitor between pages in memory only (`web/lib/grade.ts`) and vanish on reload. Still never stored, never in a URL, never sent.
- Subjects (2026-11-04): `web/lib/subjects.ts` reads the subject from a study's name and gives it a drawing, a one-line description and typical jobs. These are Frem's general words about the subject, not the school's, and the page says so. About 800 of 1369 studies match; the rest use the field's drawing.
- Cut-off history (2026-11-04): five years (2021–2025) per quota, plus credits, county, start month, Samordna's notes, gender points and extra quotas, added by `web/scripts/build-details.py`. Order: build-samordna, build-quality, build-details. Student numbers per school are from DBH table 123.
- Advisors (2026-11-04): `/radgiver` is for school counsellors, with no login. It holds nothing about students: the study list lives in the link as study ids, and the points calculator keeps its values in the page only. `/forklart` explains every term; pages link to it with `Term`.
- Inspiration (2026-11-04): `/inspirasjon` reads the visitor's own words with `web/lib/match.ts`, in the browser only, so what minors write is never sent anywhere. It handles typos, "ikke" and places, says what it understood and what it could not place, and never invents a match. Answers stay in memory (`web/lib/inspire.ts`).
- Jobs (2026-11-04): `web/lib/careers.ts` holds 50 jobs and the road to each, summarised from utdanning.no and linked on the page. `/yrke` lists them, and search understands job names. Studies are picked from the catalogue by name, not written by hand.
- Kinds of education (2026-11-04): `/utforsk` starts with kinds of education from `web/lib/educations.ts`, and every study lands in exactly one. Opening one shows where it can be taken, its variants, and filters for place and grades. Searching or filtering still reaches the full list, and `?vis=alle` shows all studies.
- Legal pages (2026-11-04): `/om`, `/kontakt`, `/personvern` and `/vilkar` exist. Aksel Holden runs Frem and is named on the pages. The contact details are set in `web/lib/org.ts` and the pages fill in. The public address goes in `NEXT_PUBLIC_SITE_URL`.
- Applicants (2026-11-04): applicants, first choices, places, qualified and offers per study for 2021–2026, matched exactly on study code by `web/scripts/build-applicants.py`. Order: build-samordna, build-quality, build-details, build-applicants, build-cutoffs.
- 2026 cut-offs (2026-11-05): from Samordna's Poenggrenserapporten, saved as `web/scripts/poenggrenser-2026.csv` and added by `web/scripts/build-cutoffs.py`. The main round is the displayed cut-off, with the supplementary round shown beside it.
- Fagskoler and folkehøgskoler (2026-11-05): 433 fagskole studies at 23 schools from Samordna (`web/scripts/build-fagskole.py`), and 78 folkehøgskoler with their lines from folkehogskole.no (`web/scripts/build-folkehogskoler.py`). `web/scripts/oppdater.sh` runs every build step in order. Analytics is optional and off until `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` is set.
- Earlier pilot data (checked 2026-11-03) in `web/lib/data.ts`: UiO, NTNU, UiB, UiT (3 studies each, cut-offs 2025 and codes from Samordna opptak's search API) and UCLA, UT Austin, University of Washington (Psychology, Computer Science, Economics; tuition, deadlines and English requirements from the schools' own pages). Semester fees for the Norwegian schools are not yet checked. US schools have no fixed grade cut-off; the check says so.
- No testimonials, case studies or statistics exist. Never invent them; add only when real and consented.
- Logo (2026-11-24): the orange compass, supplied by the user and redrawn as vector in `web/components/Logo.tsx`. One typeface, Hanken Grotesk; at most two are allowed.

- 3D worlds (2026-11-05): the user found the flat look too official, liked the first world, and rejected glossy 3D objects as cheap ("AI slop"). Do not bring those back. `web/components/worlds.ts` holds 17 worlds: the front page shows many kinds of study, and each education group has its own, with its own plinth shape, season and light (`worldKit.ts` is the building kit, `world3d.ts` the engine). Worlds belong at the top of the front page and on each education group's page, not on the `/utforsk` overview. Everywhere else uses the flat 2D drawings in `web/components/Spots.tsx`, which the user preferred over glossy 3D objects and dot prints; do not bring those two back. Front page colours are cream and one deep green. These replace the painted landscape at the top of the front page; hover animations stay banned.

- Tour (2026-11-05, renamed 2026-11-26 to "Se ni av yrkene i arbeid" so it is not read as all the jobs on Frem): the button on the front page flies through the world, stopping at nine jobs where jointed people do the work, and goes inside a large hospital ward (built in the plinth, reached through a dissolve at the door) and a lecture hall. Stops are `TOURS` in `web/components/worlds.ts`. The user chose people working over people waving, and removed the stop-motion button. Since 2026-11-26 the camera flies each leg as an eased arc over the land, drifts slowly while the card is read, and the steps at the top jump to any stop; the lecture hall has seated students (the Driving clip with arms and back bent onto the desk) and a drawn chalkboard. Figures built in code hit a quality limit, so everyone on the tour is one Mixamo character (Ch17) with recorded motion, dressed per job (`CAST` in `web/components/worlds.ts`, `web/public/figurer/figur.glb`, loaded only when the tour starts). `web/scripts/figur/konverter.tsx.txt` shows how FBX files become that file; clips need the bone prefix `mixamorig1`.
- Light only (2026-11-05): the user removed dark mode. The site has one warm light theme.

## Focus (2026-11-05)
Money comes from those who want to reach students, never from students. Build for private schools, fagskoler, folkehøgskoler and advisors first.
- Dropped: the swipe deck ("studiestokken").
- Frozen until real users ask: the mobile app, more film work, more US schools. `/topp` stays because strong students asked for it.
- Needs a backend later: school logins for profiles, and email reminders. Until then profiles are entered in `web/lib/profiles.ts`.

## Product Principles
1. Source on everything; if it is old, say so.
2. The order is the same for everyone.
3. Guidance, never a verdict: the grade check helps, the school decides.
4. Free for the student, always.
5. Minimal data about minors.

## Accessibility & Inclusion
WCAG 2.1 AA, full keyboard navigation, touch targets at least 48px, `prefers-reduced-motion` respected. Users include minors and parents with varied digital confidence.
- USA (2026-11-26): the three US schools and their nine studies are removed; Frem covers Norway only. Studying in the USA is one guide at `/usa` (how college works, applying, cost with Lånekassen, Lånekassen's list of top universities, sport, agents, EducationUSA). The old school and study URLs redirect there, and the nav item "Idrett" became "USA". The flight path on the front page stays, without place names.
