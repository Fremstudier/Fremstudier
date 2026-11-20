import type { Metadata } from "next";
import Link from "next/link";
import { STUDY_ITEMS } from "@/lib/catalog";
import { CONTACT_EMAIL, CONTACT_PHONE, phoneLink } from "@/lib/org";
import { Spot } from "@/components/Spots";

export const metadata: Metadata = { title: "For skoler | Frem", description: "Slik kan skoler presentere seg på Frem, med tydelig merking og uten å påvirke rekkefølgen." };

const OFFERS: [string, string][] = [
  ["Skolens egen presentasjon", "Egen tekst, bilder og film på skolesiden, tydelig merket som innhold fra skolen."],
  ["Merket synlighet", "En merket plass ved relevante studier og temaer. Den står for seg selv, utenfor listene."],
  ["Enklere kontakt", "«Spør skolen» går rett til opptakskontoret. Vi kan vise deg hvor mange som bruker knappen."],
  ["Innsikt uten persondata", "Samlede tall for hva som interesserer søkere til dine fag. Aldri noe om enkeltpersoner."],
];

export default function ForSchoolsPage() {
  return (
    <div className="wrap page narrow-page prose">
      <header className="page-head">
        <h1 className="d2">For skoler.</h1>
        <p className="sub">Møt elever som holder på å bestemme seg, på en måte de kan stole på.</p>
        <Spot name="campus" />
      </header>

      <section aria-labelledby="hva">
        <h2 className="d3" id="hva">Dette kan vi gjøre sammen</h2>
        <dl className="guide-list">
          {OFFERS.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
        </dl>
      </section>

      <section className="guide-section" aria-labelledby="regler">
        <h2 className="d3" id="regler">Dette kan ingen kjøpe</h2>
        <ul className="plain-list">
          <li>En bedre plassering i søk og lister. Rekkefølgen er lik for alle.</li>
          <li>Endrede tall. Poenggrenser, fullføring og søkertall kommer fra offentlige kilder.</li>
          <li>Opplysninger om elever. Vi selger aldri personopplysninger.</li>
        </ul>
        <p className="muted">Det er nettopp derfor elever og rådgivere kan stole på Frem, og derfor en plass her er verdt noe.</p>
      </section>

      <section className="guide-section" aria-labelledby="hvem">
        <h2 className="d3" id="hvem">Hvem du møter</h2>
        <p>Frem samler {STUDY_ITEMS.length.toLocaleString("nb-NO")} studier i Norge og USA, veien til 50 yrker og verktøy for <Link href="/radgiver">rådgivere</Link>. Frem er i pilotfase, og de første samarbeidene formes sammen med skolene.</p>
        <p>{CONTACT_EMAIL ? <>Ta kontakt på <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>{CONTACT_PHONE ? <> eller <a href={phoneLink(CONTACT_PHONE)}>{CONTACT_PHONE}</a></> : null}.</> : "Kontaktadressen kommer før lansering."}</p>
      </section>
    </div>
  );
}
