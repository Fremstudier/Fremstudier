import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_UPDATED, ORG_NAME } from "@/lib/org";

export const metadata: Metadata = { title: "Vilkår | Frem", description: "Hva du kan forvente av Frem." };

const TERMS: [string, string][] = [
  ["Gratis å bruke", "Frem er gratis for elever og foresatte, og du trenger ingen konto."],
  ["Veiledning, ikke opptak", "Karaktersjekken, poengkalkulatoren og forslagene gir veiledning. De lover ingen plass. Det er skolene og Samordna opptak som avgjør hvem som får tilbud."],
  ["Sjekk før du søker", "Vi kontrollerer opplysningene og viser kilden, men krav, frister, priser og poenggrenser endrer seg, og feil kan forekomme. Sjekk alltid hos skolen, Samordna opptak eller Lånekassen før du tar en avgjørelse."],
  ["Tall fra tidligere år", "Poenggrenser og fullføringstall viser hva som skjedde før. De sier ikke hva som skjer neste år, og de sier ikke hvor bra et studium er."],
  ["Generelle tekster", "Beskrivelser av fag, yrker og veien til dem er skrevet av Frem som en generell oversikt. Der det står, gjelder ikke teksten akkurat det studiet."],
  ["Lenker", "Vi lenker til skoler og offentlige tjenester, og vi har ikke ansvar for innholdet deres."],
  ["Bilder og data", "Bildene av skolene har fri lisens, og fotografen står ved hvert bilde. Filmene og tegningene er laget av Frem."],
];

export default function TermsPage() {
  return (
    <div className="wrap page narrow-page prose">
      <header className="page-head">
        <h1 className="d2">Vilkår.</h1>
        <p className="sub">{ORG_NAME ? `Frem drives av ${ORG_NAME}. ` : ""}Dette kan du forvente av oss, og dette bør du passe på selv.</p>
      </header>
      <dl className="guide-list">
        {TERMS.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
      </dl>
      <p className="muted">Se også <Link href="/personvern">personvern</Link> og <Link href="/om">hvordan Frem fungerer</Link>.</p>
      <p className="small muted guide-foot">Sist oppdatert {LEGAL_UPDATED}.</p>
    </div>
  );
}
