import type { Metadata } from "next";
import { Disclosure } from "@/components/Disclosure";
import { SportCheck } from "@/components/SportCheck";
import { APPROVED_AGENTS, SPORT_CHECKED, SPORT_SOURCES as S } from "@/lib/sport";
import { Spot } from "@/components/Spots";

export const metadata: Metadata = {
  title: "Idrett og studier i USA | Frem",
  description: "Slik fungerer college-idrett, hvilke skoler som har din idrett, og hvordan du finner en agent du kan stole på.",
};

const Src = ({ k }: { k: keyof typeof S }) => (
  <a href={S[k].url} target="_blank" rel="noopener">{S[k].label}</a>
);

export default function IdrettPage() {
  return (
    <div className="wrap page narrow-page">
      <header className="page-head">
        <h1 className="d2">Idrett og studier i USA.</h1>
        <p className="sub">I USA kan du konkurrere på høyt nivå mens du tar en grad. Her er hvordan det fungerer, og hvordan du kommer dit.</p>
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

        <Disclosure title="Hvilke skoler har din idrett?" hint="Idrettssjekk for skolene i piloten" open>
          <SportCheck />
          <p className="small muted">Kilde: skolenes egne idrettssider, kontrollert {SPORT_CHECKED}.</p>
        </Disclosure>

        <Disclosure title="Agenter" hint={APPROVED_AGENTS.length ? `${APPROVED_AGENTS.length} kontrollerte agenter` : "Vi kontrollerer agenter nå"}>
          <p>
            Mange bruker en agent som hjelper med video, kontakt med trenere og papirarbeid. Det kan spare tid, men koster
            ofte penger. Frem viser bare agenter vi har kontrollert, sortert A–Å. Du tar kontakt selv, og Frem deler ingen
            opplysninger om deg.
          </p>
          {APPROVED_AGENTS.length ? (
            <ul className="study-list">
              {APPROVED_AGENTS.map((a) => (
                <li key={a.name} className="sport-hit">
                  <div className="sport-hit-top"><b>{a.name}</b><span className="muted">{a.based} · {a.sports}</span></div>
                  <p className="small">Pris: {a.price} · <a href={a.url} target="_blank" rel="noopener">Nettside</a></p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">Vi går gjennom agentene nå og legger dem ut når de er kontrollert.</p>
          )}
          <h2 className="d3 agent-q">Spør agenten før du betaler</h2>
          <ul className="plain-list">
            <li>Hva koster det, totalt, og hva er inkludert?</li>
            <li>Hva skjer hvis jeg ikke får stipend? Får jeg pengene tilbake?</li>
            <li>Kan jeg se kontrakten før jeg bestemmer meg, og hvor lang er den?</li>
            <li>Kan jeg snakke med utøvere dere har hjulpet i min idrett?</li>
          </ul>
          <p className="muted">
            Lover noen deg stipend før en trener har sett deg, er det et faresignal. Gratis veiledning får du hos <Src k="educationUsa" />.
          </p>
        </Disclosure>
      </div>
    </div>
  );
}
