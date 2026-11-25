import type { Metadata } from "next";
import { Spot } from "@/components/Spots";
import { CAREER_CENTRES, GUIDANCE, GUIDANCE_CHECKED } from "@/lib/guidance";
import { phoneLink } from "@/lib/org";

export const metadata: Metadata = {
  title: "Flere som kan hjelpe | Frem",
  description: "Gratis karriereveiledning på chat og telefon, og karrieresenteret i fylket ditt.",
  alternates: { canonical: "/hjelp" },
};

export default function HelpPage() {
  return (
    <div className="wrap page narrow-page talk">
      <header className="page-head">
        <h1 className="d2">Flere som kan hjelpe.</h1>
        <p className="sub">Frem er et sted å begynne. Her er andre du kan spørre, helt uten å betale.</p>
        <Spot name="signpost" />
      </header>

      <section aria-labelledby="naa">
        <h2 className="d3" id="naa">Chat eller telefon</h2>
        <p>Karriereveiledning.no svarer på spørsmål om utdanning og jobb. Det er gratis og anonymt, og veilederne har taushetsplikt.</p>
        <p className="talk-row">
          <a className="btn" href={GUIDANCE.contact} target="_blank" rel="noopener">Gå til chatten</a>
          <a className="btn alt" href={phoneLink(GUIDANCE.phone)}>Ring {GUIDANCE.phone}</a>
        </p>
        <p className="small muted">Åpent mandag til torsdag 09–15 og fredag 09–12. Vil du være anonym når du ringer, må du skjule nummeret ditt.</p>
      </section>

      <section className="guide-section" aria-labelledby="skolen">
        <h2 className="d3" id="skolen">Rådgiveren på skolen</h2>
        <p>Går du på videregående, er rådgiveren ofte det raskeste stedet å begynne. Ta gjerne med studiene du har lagret på Frem.</p>
      </section>

      <section className="guide-section" aria-labelledby="fylket">
        <h2 className="d3" id="fylket">Karrieresenteret i fylket ditt</h2>
        <p>Alle fylker har et offentlig karrieresenter med gratis veiledning. Tilbudet er litt forskjellig, så se på siden hva de hjelper med og hvordan du bestiller time.</p>
        <ul className="centres">
          {CAREER_CENTRES.map((c) => (
            <li key={c.county}><a href={c.url} target="_blank" rel="noopener"><b>{c.county}</b><span>{c.label}</span></a></li>
          ))}
        </ul>
      </section>

      <p className="small muted study-src">Kilde: <a href={GUIDANCE.list} target="_blank" rel="noopener">Karriereveiledning.no</a>, kontrollert {GUIDANCE_CHECKED}.</p>
    </div>
  );
}
