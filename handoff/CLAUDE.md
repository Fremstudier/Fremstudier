# Frem: prosjektbrief for utvikling

Les hele denne filen før du gjør noe. Spør meg før du tar valg som står under «Åpne beslutninger».

## Hva Frem er
En gratis plattform for norske ungdommer som vil studere utenfor Norge. Versjon 1: kun universiteter i USA, kun for norske søkere. Brukeren finner **studier** først (ikke bare universiteter), ser krav, frister og kostnader med kilde, og sjekker om karakterene rekker. Senere: idrett og college-rekruttering (kontakt med trenere og agenter), studie- og karrierevalg, personlig profil «Min Frem».
Slagord: «Discover what you can become». Norsk bokmål er hovedspråk i grensesnittet.

## Forretningsregler som aldri kan brytes
1. Gratis for elever og foresatte. Inntekt kommer fra skolene.
2. Betalt synlighet kan **aldri** påvirke rekkefølge i søk og lister. Alle lister er sortert A–Å eller etter brukerens egne filtre. Betalte plasser er alltid tydelig merket.
3. Hver opplysning om en skole eller et studium har **kilde og kontrolldato** (`last_verified_at`). Uten kilde kan den ikke publiseres. Gamle opplysninger vises ikke som bekreftet.
4. Karaktersjekken er veiledning, ikke et opptaksvedtak. Resultat per krav har tre tilstander: oppfylt, ikke oppfylt, kan ikke vurderes. Tilstand vises alltid med ikon og ord, aldri bare farge.
5. Brukerne er ofte under 18. GDPR og barns personvern gjelder fra dag én: minst mulig data, ingen salg av personopplysninger, ingen sporing til reklame, samtykke fra foresatte under aldersgrensen, EU-hosting. Ingen innlogging kreves for å utforske.

## Teknisk retning (forslag, bekreft med meg)
- Web først. Next.js (App Router, TypeScript) og Supabase (Postgres, Auth, RLS) i EU-region.
- Databasen er startet: `db/0001_foundation.sql` (schemaene governance, catalog og account, RLS, rollesjekk `governance.has_role`, trigger som krever `last_verified_at` for publisering, revisjonslogg, firøyekontroll via `change_requests`, skjult tabell for sponsorater, view `stale_facts`). Testet mot lokal Postgres. Bygg videre på den, ikke skriv den om.
- Ikke bruk Google Analytics. Bruk personvernvennlig statistikk uten sporing til reklame.
- Tilgjengelighet: WCAG 2.1 AA, tastaturnavigasjon, minst 48px trykkflater, respekter `prefers-reduced-motion`.
- Ved lansering: robots.txt, sitemap, unike sidetitler og beskrivelser, delebilde, strukturert data, egen 404-side, personvernerklæring og vilkår (jurist må vurdere tekstene).

## Sider i versjon 1 (alle finnes som prototype i `prototype/prototype.html`)
Forside (søk og fagområder, grunner til å studere utenfor Norge, slik går du frem, kalkulator-demo, Lånekassen, FAQ), Utforsk (faner: Studier / Universiteter, søk og filtre), Studieside (hvorfor dette studiet, kostnad, krav mot brukerens profil, yrker, beslektede studier, kart), Universitetsside (studier, idrett), Karakterkalkulator, Om oss, Kontakt (med takkeside), Personvern, Vilkår, 404. Ruter i prototypen bruker hash; i produksjon skal de bli ekte URL-er.
Fiktive data i prototypen (6 skoler, 14 studier) skal byttes ut med ekte, verifiserte data fra en pilot på 3–5 amerikanske universiteter.

## Designretning (viktig, brukeren har avvist mye)
Brukeren mener tidligere versjoner så «AI-aktige» ut. Ønsket nå:
- **Pustelig**: off-white bakgrunn (ikke ren hvit), mye luft mellom seksjoner, lette skrifter.
- **Dynamisk, ikke statisk**: malt, illustrert landskap i lag med parallakse, en flyrute som tegnes ved scrolling, mykt innfadende innhold, sideoverganger. Alt skrus av for `prefers-reduced-motion`.
- **Illustrasjoner skal være med.** Prototypens illustrasjoner er laget i kode (SVG) og er en plassholder for stilen: dempet varm palett (sand, oker, murstein, grågrønn), akvarell-struktur, tynne omriss. Målet er ekte håndmalte illustrasjoner av en illustratør senere. Referansen brukeren liker: redaksjonelle, malte illustrasjoner i varme jordfarger (ikke kopier andres stil eller figurer).
- Skrift: Schibsted Grotesk (norsk). Aldri Inter, Geist eller Space Grotesk.
- Skarpe, små hjørner (0–2px). Ingen blåtoner i grensesnittet. Én mørk grønn aksentfarge (`#1F5F4E`), rust for «ikke oppfylt».
- **Unngå disse AI-kjennetegnene** (brukeren har sendt listen): harde gradienter, lucide-lignende ikoner, ren hvit bakgrunn, regnbuefarger, drop shadows, tre funksjonskort på rad, emojis, liquid glass, tankestreker (em dashes), farget venstrestripe, falske anmeldelser, bento-grids, terminalvinduer, «det er ikke X, det er Y»-setninger, runde hjørner, lilla og svart, glødende orber, prikkrutenett, glitrende ikoner, animerte piler, hover-animasjoner, neonfarger, kjedelige pastellfarger, mono-skrift som pynt, store bokstaver med bred bokstavavstand som pynt.
- Ingen falske omtaler, ingen oppdiktede tall. Casehistorier og omtaler først når de er ekte og samtykket.
- Eksempeldata skal alltid være merket som eksempeldata.
- Tonen: direkte, varm, konkret norsk. Overbevis om at det er spennende å studere utenfor Norge, uten å love noe.

## Åpne beslutninger (spør meg)
1. Navn og varemerke «Frem»: ikke sjekket hos Patentstyret eller som domene (jeg gjør dette selv).
2. Hvem verifiserer dataene, og hvor mange universiteter i piloten (30–50 senere)?
3. Hvem eier selskapet / er behandlingsansvarlig (GDPR)?
4. Aldersgrense og samtykke fra foresatte.
5. Originalt logo i vektorformat: prototypen bruker en tilnærmet SVG-tracing av logoen.
6. Illustratør og ekte campusbilder (kreditert).

## Mapper i denne pakken
- `prototype/prototype.html`: ferdig bygget klikkbar prototype (åpnes i nettleser). `prototype-source.html` er kilden med `LOGOPATH` og `/*ART*/` som plassholdere.
- `db/0001_foundation.sql`: databaseskjema.
- `illustrations/`: generator for prototypens illustrasjoner (Python) og ferdig `art.json`.
- Designsystemet (tidligere versjon med blå farger og andre fonter) er foreldet. Prototypen er den gjeldende designretningen. Lag et nytt designsystem ut fra den.
