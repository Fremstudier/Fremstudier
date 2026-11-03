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
- Typeface (confirmed 2026-11-03): headings in Playfair Display (user's explicit choice, for more character); body, numbers and controls in Hanken Grotesk, thin and sharp in the spirit of Apple's website. Inter stays excluded.
- Earlier (2026-11-03): blue was wanted. The user asked for Apple-like minimalism, several shades of blue, and no yellow or red; too much information at once felt overwhelming.
- Banned "AI tells" (user's list): hard gradients, lucide-style icons, pure white background, rainbow colours, drop shadows, three feature cards in a row, emojis, liquid glass, em dashes, coloured left stripe, fake reviews, bento grids, terminal windows, "it's not X, it's Y" sentences, rounded corners, purple and black, glowing orbs, dot grids, sparkle icons, animated arrows, hover animations, neon, dull pastels, monospace as decoration, uppercase wide-tracked labels as decoration.
- Respect `prefers-reduced-motion`.

## Evidence on Hand
- Pilot data (checked 2026-11-03) in `web/lib/data.ts`: UiO, NTNU, UiB, UiT (3 studies each, cut-offs 2025 and codes from Samordna opptak's search API) and UCLA, UT Austin, University of Washington (Psychology, Computer Science, Economics; tuition, deadlines and English requirements from the schools' own pages). Semester fees for the Norwegian schools are not yet checked. US schools have no fixed grade cut-off; the check says so.
- No testimonials, case studies or statistics exist. Never invent them; add only when real and consented.
- Logo: approximate SVG tracing in `web/components/Logo.tsx`; original vector pending.

## Product Principles
1. Source on everything; if it is old, say so.
2. The order is the same for everyone.
3. Guidance, never a verdict: the grade check helps, the school decides.
4. Free for the student, always.
5. Minimal data about minors.

## Accessibility & Inclusion
WCAG 2.1 AA, full keyboard navigation, touch targets at least 48px, `prefers-reduced-motion` respected. Users include minors and parents with varied digital confidence.
