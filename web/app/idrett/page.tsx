import type { Metadata } from "next";
import { Disclosure } from "@/components/Disclosure";
import { AgentInfo } from "@/components/AgentInfo";
import Link from "next/link";
import { SPORT_SOURCES as S } from "@/lib/sport";
import { Spot } from "@/components/Spots";

export const metadata: Metadata = {
  title: "Idrett og studier i USA | Frem",
  description: "Slik fungerer college-idrett i USA, hva du må ha på plass, og hvordan du finner en agent du kan stole på.",
};

const Src = ({ k }: { k: keyof typeof S }) => (
  <a href={S[k].url} target="_blank" rel="noopener">{S[k].label}</a>
);

export default function IdrettPage() {
  return (
    <div className="wrap page narrow-page">
      <header className="page-head">
        <h1 className="d2">Idrett og studier i USA.</h1>
        <p className="sub">I USA kan du konkurrere på høyt nivå mens du tar en grad. Her er hvordan det fungerer, og hvordan du kommer dit. Se også <Link href="/usa">hvordan det er å studere i USA</Link>.</p>
        <Spot name="run" />
      </header>

      <div className="disc-list">
        <Disclosure title="Slik fungerer college-idrett" hint="NCAA, NAIA og stipend">
          <p>
            Det meste av college-idretten i USA er organisert i <b>NCAA</b>, som har tre divisjoner. Division I har høyest nivå og
            flest idrettsstipend. Division I og II kan gi idrettsstipend, Division III kan ikke. Ved Division III får likevel mange
            utøvere stipend for skoleprestasjoner eller etter behov.
          </p>
          <p>
            Ved siden av NCAA finnes <b>NAIA</b>, et mindre forbund med egne regler, som også gir idrettsstipend.
          </p>
          <p className="muted">
            Ifølge NCAA får bare rundt 2 prosent av idrettsutøvere på videregående idrettsstipend. Det er trenerne som bestemmer
            hvem som får stipend, og ingen kan garantere det.
          </p>
          <p className="small muted">Kilder: <Src k="ncaaScholarships" /> · <Src k="ncaaD3" /> · <Src k="naiaIntl" /></p>
        </Disclosure>

        <Disclosure title="Dette må du ha på plass" hint="Eligibility Center, karakterer og amatørstatus">
          <ul className="plain-list">
            <li><b>Registrering i NCAA Eligibility Center</b> for Division I og II. Der sjekkes karakterene dine og at du er amatør. For Division III sjekkes bare amatørstatus.</li>
            <li><b>Godkjente fag og snitt.</b> NCAA krever 16 godkjente kjernefag. Minstesnittet i disse fagene er 2,3 (Division I) og 2,2 (Division II) på amerikansk skala.</li>
            <li><b>Vitnemål og karakterutskrifter</b> fra niende trinn og ut, på norsk med godkjent oversettelse til engelsk.</li>
            <li><b>Amatørstatus.</b> Har du fått lønn eller premiepenger for idretten, kan det påvirke om du får konkurrere.</li>
            <li><b>Opptak ved skolen.</b> Du må fortsatt søke og bli tatt opp som student, med engelsktest og frister som vanlig.</li>
          </ul>
          <p className="small muted">Kilder: <Src k="ncaaIntl" /> · <Src k="ncaaGuide" /></p>
        </Disclosure>

        <Disclosure title="Tidslinje" hint="Begynn rundt halvannet år før">
          <ol className="plain-list">
            <li><b>Vg1–Vg2:</b> Finn ut hvilket nivå du passer på, og samle resultater og video.</li>
            <li><b>Rundt 1,5 år før studiestart:</b> Ta kontakt med trenere og registrer deg i Eligibility Center.</li>
            <li><b>Høsten før:</b> Ta engelsktest og søk opptak ved skolene.</li>
            <li><b>Våren før:</b> Bestem deg, og send endelig vitnemål til Eligibility Center.</li>
          </ol>
          <p className="small muted">Anbefalingen om å starte rundt 1,5 år før kommer fra <Src k="educationUsa" />.</p>
        </Disclosure>


        <AgentInfo />
      </div>
    </div>
  );
}
