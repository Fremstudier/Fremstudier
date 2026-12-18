import type { Metadata } from "next";
import Link from "next/link";
import { PROGRAMS, UNIVERSITIES } from "@/lib/catalog";
import { DBH_SOURCE } from "@/lib/data";
import { Spot } from "@/components/Spots";
import { Team } from "@/components/Team";

export const metadata: Metadata = { title: "Om Frem", description: "Hva Frem er, hvor tallene kommer fra, og hvordan rekkefølgen holdes lik for alle." };

export default function AboutPage() {
  return (
    <div className="wrap page narrow-page prose">
      <header className="page-head">
        <h1 className="d2">Om Frem.</h1>
        <p className="sub">Frem hjelper unge å finne ut hva de kan bli, hvor de kan studere det, og hva som skal til.</p>
        <Spot name="boat" />
      </header>

      <section className="guide-section" aria-labelledby="hva">
        <h2 className="d3" id="hva">Hva du finner her</h2>
        <p>{PROGRAMS.length.toLocaleString("nb-NO")} studier ved {UNIVERSITIES.length} skoler i Norge, med krav, poenggrenser og frister. Vi forklarer også veien til yrkene, hva Lånekassen dekker, og hvordan opptak fungerer. Frem er i pilotfase, så noe mangler fortsatt.</p>
      </section>

      <section className="guide-section team-on-om" aria-labelledby="hvem">
        <Team headingId="hvem" />
      </section>

      <section className="guide-section" aria-labelledby="regler">
        <h2 className="d3" id="regler">Fem regler vi holder oss til</h2>
        <ul className="plain-list">
          <li><b>Kilde på alt.</b> Tall og krav viser hvor de kommer fra. Vet vi ikke noe, sier vi det.</li>
          <li><b>Lik rekkefølge for alle.</b> Lister går fra A til Å eller etter det du selv velger. Ingen kan betale seg til en bedre plass.</li>
          <li><b>Veiledning, ikke fasit.</b> Karaktersjekken og forslagene hjelper deg, men skolen avgjør hvem som får plass.</li>
          <li><b>Gratis for elever.</b> Det koster ingenting å bruke Frem.</li>
          <li><b>Minst mulig data om unge.</b> Du trenger ikke logge inn. Lagrede studier, og karakterene hvis du ber oss huske dem, ligger bare i nettleseren på enheten din. Les mer i <Link href="/personvern">personvernerklæringen</Link>.</li>
        </ul>
      </section>

      <section className="guide-section" aria-labelledby="kilder">
        <h2 className="d3" id="kilder">Hvor tallene kommer fra</h2>
        <ul className="plain-list">
          <li>Studier, krav og poenggrenser: <a href="https://sok.samordnaopptak.no/" target="_blank" rel="noopener">Samordna opptak</a>.</li>
          <li>Fullføring, frafall og studenttall: <a href={DBH_SOURCE.url} target="_blank" rel="noopener">DBH</a>, under norsk lisens for offentlige data.</li>
          <li>Lån og stipend: <a href="https://lanekassen.no/" target="_blank" rel="noopener">Lånekassen</a>.</li>
          <li>Veien til yrkene: oppsummert fra <a href="https://utdanning.no/" target="_blank" rel="noopener">utdanning.no</a>.</li>
        </ul>
        <p>Vi henter nye tall én gang i året, etter at Samordna opptak har publisert poenggrensene fra hovedopptaket i juli. Ser du noe som er feil, si fra på <Link href="/kontakt">kontaktsiden</Link>.</p>
        <p className="muted">Filmene og beskrivelsene av fag er laget av Frem. Der teksten er vår egen, står det på siden.</p>
      </section>

      <section className="guide-section" aria-labelledby="penger">
        <h2 className="d3" id="penger">Hvordan Frem tjener penger</h2>
        <p>Planen er at skoler kan betale for egne verktøy og for merkede plasser. Betalt synlighet er alltid merket, og den kan aldri endre rekkefølgen i søk og lister. I piloten finnes ingen betalte plasser.</p>
      </section>

    </div>
  );
}
