---
target: forsiden (web/app/page.tsx)
total_score: 27
max_score: 36
na_heuristics: 7
p0_count: 1
p1_count: 2
target_identity: "file:/Users/linesovik/frem/web/app/page.tsx"
target_fingerprint: "sha256:e91e2a41df40252c062601fee2ead50c71ca688e9807ae061f172546db6f694d"
target_path: /Users/linesovik/frem/web/app/page.tsx
timestamp: 2026-11-03T17-10-51Z
slug: web-app-page-tsx
---
Method: dual-agent (A: design review · B: detector + browser)

## Design Health Score
| # | Heuristic | Score | Key issue |
|---|---|---|---|
| 1 | Visibility of system status | 3 | Grade demo updates live; primary routes 404 without notice |
| 2 | Match system / real world | 4 | Norwegian vocabulary (snitt, R1, vitnemål, Lånekassen), comma decimals |
| 3 | User control and freedom | 2 | Endless marquee without pause; all primary routes 404 |
| 4 | Consistency and standards | 3 | Nav order puts Forside last; FAQ heading styled as eyebrow |
| 5 | Error prevention | 3 | parseFloat accepts "4,65,1" silently |
| 6 | Recognition rather than recall | 3 | Search placeholder truncated on mobile |
| 7 | Flexibility and efficiency | n/a | Landing page |
| 8 | Aesthetic and minimalist design | 3 | ~10 sections, fields listed twice (marquee + list) |
| 9 | Error recovery | 3 | Clear inline error; misleading "Oppfyller kravene" verdict |
| 10 | Help and documentation | 3 | FAQ good but late |
| Total | | 27/36 | Good (75%) |

## Design specificity
Mostly authored: fjord hero, Norway-USA flight path, R1/snitt/Lånekassen, equal-order principle. Generic: alternating zig-zag reasons section, marquee repeating the field list.
Detector: CLI clean (text-only, 13 files). Browser: low-contrast placeholder 4.4:1 (page.tsx:58), unbalanced heading (page.tsx:130), marquee (home.css:41). False positives: 2x shape-assembled-illustration (brief-mandated SVG art).

## Priority issues
- [P0] GradeDemo shows "Oppfyller kravene" while language test is unknown (GradeDemo.tsx:48). Breaks business rule 4. Fix: count all requirements, show "kan ikke vurderes", add "veiledning, ikke opptak". clarify + harden.
- [P1] Mobile crops away hero figure/village and Norge end of journey (home.css:97, .journey). adapt.
- [P1] Money section under-designed: USD only, no source/date, no next step (page.tsx:127). clarify + layout.
- [P2] Desktop first screen mostly empty sand; landscape below fold. layout.
- [P2] Too many entry points, marquee duplicates field list, page ends flat with no closing CTA. distill.

## Persona red flags
Jordan: reads green "Oppfyller kravene" as admission; R1 without "or equivalent" hint; nav/chips 404.
Riley: "4,65,1" accepted; "0 av 2" vs 3 requirements; hero stays sand in dark mode.
Casey: placeholder truncated; chips wrap; marquee moves while reading; demo results below input.

## Minor
Placeholder contrast 4.4:1; text-wrap balance on headings; FAQ section missing .section spacing; 12px tags; English footer tagline; hero names real US places while data is fictional.

## Questions
1. Why is the grade check (the unique offer) the 7th section?
2. Would a parent trust "Kilde på alt" when cost figures above carry no source?
3. What does the page show of life there, not just logistics?
