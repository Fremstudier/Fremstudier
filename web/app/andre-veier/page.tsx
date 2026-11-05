import type { Metadata } from "next";
import Link from "next/link";
import { FolkList, type Folk } from "@/components/FolkList";
import { DIRECT_SCHOOLS } from "@/lib/data";
import folk from "@/lib/folkehogskoler.json";
import { Spot } from "@/components/Spots";

export const metadata: Metadata = {
  title: "Folkehøgskole og andre veier | Frem",
  description: "Alle folkehøgskolene, og skoler du søker direkte hos utenfor Samordna opptak.",
};

export default function OtherRoutesPage() {
  return (
    <div className="wrap page narrow-page prose">
      <header className="page-head">
        <h1 className="d2">Andre veier.</h1>
        <p className="sub">Ikke alt går gjennom Samordna opptak. Her er folkehøgskolene og skolene du søker direkte hos.</p>
        <Spot name="camp" />
      </header>

      <section aria-labelledby="folk">
        <h2 className="d3" id="folk">Folkehøgskole</h2>
        <p>Et år uten karakterer, der du bor på skolen og fordyper deg i noe du liker. Du søker direkte hos hver skole. Opptaket åpner 15. november, og det lønner seg å være tidlig. Fullført år gir 2 <Link href="/forklart#tilleggspoeng">tilleggspoeng</Link>, men de fjernes fra 2028.</p>
        <FolkList schools={folk as Folk[]} />
        <p className="small muted">Skoler og linjer er hentet fra <a href="https://www.folkehogskole.no/skoler" target="_blank" rel="noopener">folkehogskole.no</a>, som også har pris og søknad. Du kan søke <a href="https://lanekassen.no/nb-NO/stipend-og-lan/norge/folkehogskole-i-norge/soknad-for-folkehogskole/" target="_blank" rel="noopener">støtte hos Lånekassen</a>.</p>
      </section>

      <section className="guide-section" aria-labelledby="direkte">
        <h2 className="d3" id="direkte">Skoler du søker direkte hos</h2>
        <p>Disse er ikke med i Samordna opptak, så de har egne frister, krav og priser. Mange tar skolepenger, og Lånekassen kan gi støtte til godkjente studier.</p>
        <ul className="study-list">
          {DIRECT_SCHOOLS.map((s) => (
            <li key={s.url}>
              <a className="study-row" href={s.url} target="_blank" rel="noopener">
                <span className="study-main"><b>{s.name}</b><span>{s.text}</span></span>
              </a>
            </li>
          ))}
        </ul>
        <p className="small muted">Listen er et utvalg, ikke en rangering. Vi har ikke kontrollert frister og priser for disse skolene.</p>
      </section>

      <section className="guide-section" aria-labelledby="fagskole">
        <h2 className="d3" id="fagskole">Fagskole</h2>
        <p>Korte, praktiske utdanninger rettet mot en jobb. Du finner dem under <Link href="/utforsk">Utforsk</Link>, og du søker gjennom Samordna opptak for fagskoler.</p>
      </section>
    </div>
  );
}
