import type { Metadata } from "next";
import Link from "next/link";
import { AgentInfo } from "@/components/AgentInfo";
import { Disclosure } from "@/components/Disclosure";
import { LoanCalc } from "@/components/LoanCalc";
import { Spot } from "@/components/Spots";
import { LANEKASSEN, LANEKASSEN_US_LIST, US_DEGREE_NOTE } from "@/lib/data";
import { SPORT_SOURCES } from "@/lib/sport";

export const metadata: Metadata = {
  title: "Studere i USA | Frem",
  description: "Slik fungerer college i USA, hvordan du søker, hva det koster med Lånekassen, idrett, agenter og hvor du får gratis hjelp.",
  alternates: { canonical: "/usa" },
};

const EDUCATION_USA = { label: "EducationUSA Norge", url: "https://education.usa.no/" };

// A guide, not a catalogue: Frem has no school pages for the USA, and you apply to each school directly.
export default function UsaPage() {
  return (
    <div className="wrap page narrow-page">
      <header className="page-head">
        <h1 className="d2">Studere i USA.</h1>
        <p className="sub">Slik fungerer college, hvordan du kommer inn og hva det koster. Du søker direkte hos hver skole, ikke gjennom Samordna opptak.</p>
        <Spot name="campus" />
      </header>

      <div className="disc-list">
        <Disclosure title="Slik fungerer college" hint="Fire år, og hovedfaget velger du ofte underveis" open>
          <p>{US_DEGREE_NOTE}</p>
          <p>Amerikanerne sier ofte «college» om hele studietiden, også ved store universiteter. Etter bacheloren kan du ta en master, i USA eller hjemme.</p>
        </Disclosure>

        <Disclosure title="Slik kommer du inn" hint="Direkte hos skolen, uten fast snittgrense">
          <ul className="plain-list">
            <li><b>Ingen fast snittgrense.</b> Skolene ser på karakterer, essay, anbefalinger og hva du har gjort utenom skolen, samlet.</li>
            <li><b>Du søker hos hver skole.</b> Mange skoler bruker en felles søknad, men hver skole har egne krav og frister.</li>
            <li><b>Engelsktest.</b> De fleste krever en test, for eksempel TOEFL eller IELTS. Hvilken poengsum som holder, står hos skolen.</li>
            <li><b>Tidlige frister.</b> Fristene er ofte høsten eller vinteren året før du begynner. Begynn å planlegge i Vg2.</li>
            <li><b>Vitnemål på engelsk.</b> Norske karakterer godtas, men du trenger oversatte dokumenter.</li>
          </ul>
          <p className="muted">Sjekk alltid kravene på skolens egen side før du søker.</p>
        </Disclosure>

        <Disclosure title="Hva koster det?" hint="Lånekassen gir støtte, også til skolepenger">
          <LoanCalc initialCountry="USA" />
        </Disclosure>

        <Disclosure title="Ekstra stipend ved toppuniversiteter" hint={`${LANEKASSEN_US_LIST.names.length} skoler på Lånekassens liste`}>
          <p>Ved disse universitetene kan du få utvidet stipend til skolepenger fra Lånekassen i {LANEKASSEN.year}. Listen endres, så sjekk Lånekassen før du søker.</p>
          <ul className="plain-list us-list">
            {LANEKASSEN_US_LIST.names.map((n) => <li key={n}>{n}</li>)}
          </ul>
          <p className="small muted">Kilde: <a href={LANEKASSEN_US_LIST.source.url} target="_blank" rel="noopener">{LANEKASSEN_US_LIST.source.label}</a> · <a href={LANEKASSEN.sources.abroad} target="_blank" rel="noopener">Lånekassen, utvidet stipend</a>.</p>
        </Disclosure>

        <Disclosure title="Idrett og stipend" hint="Konkurrer på høyt nivå mens du studerer">
          <p>Driver du med idrett, kan du konkurrere for skolen og kanskje få idrettsstipend. Det krever egne registreringer og at trenerne vil ha deg.</p>
          <p><Link href="/idrett">Slik fungerer college-idrett</Link></p>
        </Disclosure>

        <AgentInfo />

        <Disclosure title="Gratis hjelp" hint="Før du betaler noen">
          <p>{EDUCATION_USA.label} er den offisielle rådgivningstjenesten for studier i USA, og gir gratis veiledning om søknad, tester, stipend og idrett.</p>
          <p><a href={EDUCATION_USA.url} target="_blank" rel="noopener">Gå til {EDUCATION_USA.label}</a> · <a href={SPORT_SOURCES.educationUsa.url} target="_blank" rel="noopener">Om idrettsstipend</a></p>
          <p className="muted">Rådgiveren på skolen og <Link href="/hjelp">karrieresenteret i fylket ditt</Link> kan også hjelpe deg å tenke gjennom valget.</p>
        </Disclosure>
      </div>
    </div>
  );
}
