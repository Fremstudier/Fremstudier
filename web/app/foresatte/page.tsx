import type { Metadata } from "next";
import Link from "next/link";
import { LoanCalc } from "@/components/LoanCalc";
import { Spot } from "@/components/Spots";
import { LANEKASSEN as L } from "@/lib/data";
import { YEAR_WHEEL } from "@/lib/guide";

export const metadata: Metadata = {
  title: "For foresatte: å studere i Norge | Frem",
  description: "Hva det koster å studere i Norge, hva Lånekassen gir, viktige datoer og hvordan du kan hjelpe.",
  alternates: { canonical: "/foresatte" },
};

const CHECKED = "26.12.2026";

// The dates a family needs to remember. The full list is on /forklart and /radgiver.
const DATES = ["1. februar", "1. mars", "15. april", "1. juli", "20. juli", "24. juli"];

const FACTS: [string, string][] = [
  ["Offentlige skoler tar ikke skolepenger", "Norske studenter betaler bare en semesteravgift. Private høgskoler tar ofte skolepenger."],
  ["Alle studenter kan få studielån", `Inntil ${L.maxGrantShare * 100} % av basislånet kan bli stipend. Lånet er rentefritt så lenge studenten får støtte til å studere på fulltid.`],
  ["Å bo hjemme påvirker stipendet", "Den som bor sammen med foreldrene sine, får beholde lånet, men får ikke gjort det om til stipend."],
  ["De fleste søker på ett sted", "Samordna opptak samler søknadene til de fleste universiteter, høgskoler og fagskoler."],
];

const HELP: [string, string][] = [
  ["Start med interessene", "«Hva liker du å holde på med?» er lettere å svare på enn «Hva skal du bli?»."],
  ["Let sammen", "Sett dere ned med to eller tre studier og les om dem sammen."],
  ["Husk datoene", "Legg 15. april i kalenderen, og 1. mars hvis studiet har tidlig frist."],
  ["La ungdommen velge", "Drømmestudiet bør stå øverst i søknaden. Man får tilbud på det øverste man kommer inn på."],
];

export default function ParentsPage() {
  return (
    <div className="wrap page narrow-page prose">
      <header className="page-head">
        <h1 className="d2">For deg som er foresatt.</h1>
        <p className="sub">Det viktigste om å studere i Norge, og hvordan du kan hjelpe.</p>
        <Spot name="trio" />
      </header>

      <section aria-labelledby="kort">
        <h2 className="d3" id="kort">Kort fortalt</h2>
        <dl className="guide-list">
          {FACTS.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
        </dl>
        <p className="small muted">
          Kilder: <a href="https://www.lanekassen.no/nb-NO/stipend-og-lan/hoyere-utdanning/" target="_blank" rel="noopener">Lånekassen</a> og{" "}
          <a href="https://utdanning.no/tema/soknad_og_opptak/slik_soker_du_hoyere_utdanning" target="_blank" rel="noopener">utdanning.no</a>, kontrollert {CHECKED}.
        </p>
      </section>

      <section className="guide-section" aria-labelledby="penger">
        <h2 className="d3" id="penger">Hva gir Lånekassen?</h2>
        <p className="muted">Velg hvor mange år studiet varer.</p>
        <LoanCalc />
      </section>

      <section className="guide-section" aria-labelledby="datoer">
        <h2 className="d3" id="datoer">Datoer å huske</h2>
        <ol className="wheel">
          {YEAR_WHEEL.filter(([d]) => DATES.includes(d)).map(([d, t]) => <li key={d}><b>{d}</b><span>{t}</span></li>)}
        </ol>
        <p className="small muted">
          Kilde: <a href="https://utdanning.no/tema/soknad_og_opptak/soknadsfrister_til_hoyere_utdanning" target="_blank" rel="noopener">utdanning.no</a>, kontrollert {CHECKED}. Sjekk alltid Samordna opptak for det året dere søker.
        </p>
        <p><Link href="/forklart">Se hvordan poeng og opptak fungerer</Link></p>
      </section>

      <section className="guide-section" aria-labelledby="hjelpe">
        <h2 className="d3" id="hjelpe">Slik kan du hjelpe</h2>
        <dl className="guide-list">
          {HELP.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
        </dl>
      </section>

      <section className="guide-section" aria-labelledby="sammen">
        <h2 className="d3" id="sammen">Finn ut hva ungdommen kan bli</h2>
        <p>Skriv hva ungdommen liker, så leter vi gjennom alle studiene. Gjør det gjerne sammen.</p>
        <p className="talk-row">
          <Link className="btn" href="/usikker">Prøv sammen</Link>
          <Link className="btn alt" href="/usikker">Still et spørsmål</Link>
        </p>
      </section>
    </div>
  );
}
