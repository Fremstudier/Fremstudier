import Link from "next/link";
import { ArtDefs } from "@/components/ArtDefs";
import { GradeDemo } from "@/components/GradeDemo";
import { HeroScene } from "@/components/HeroScene";
import { Journey } from "@/components/Journey";
import { RevealObserver } from "@/components/RevealObserver";
import { birds, heroGround, journey, vignettes } from "@/lib/art";
import { LoanCalc } from "@/components/LoanCalc";
import { ACTIVE_FIELDS, FAQ } from "@/lib/data";
import "./home.css";

const REASONS: { art: keyof typeof vignettes; title: string; text: string }[] = [
  { art: "books", title: "I Norge", text: "Ingen skolepenger på offentlige universiteter, og familien i nærheten." },
  { art: "clock", title: "Idrett og studier", text: "I USA kan du konkurrere på høyt nivå mens du tar en grad." },
  { art: "bag", title: "Et nytt hverdagsliv", text: "Nytt land, nye venner, engelsk hele dagen." },
  { art: "globe", title: "Samme hjelp, uansett hvor", text: "Lånekassen gir støtte både hjemme og ute." },
];

const STEPS = ["Finn studiet", "Les deg opp", "Se pris og Lånekassen", "Sjekk karakterene og søk"];

function Search({ id }: { id: string }) {
  return (
    <form className="search" role="search" action="/utforsk">
      <label htmlFor={id} className="sr-only">Hva vil du studere?</label>
      <input className="search-input" id={id} name="q" placeholder="Hva vil du studere?" autoComplete="off" />
      <button className="btn" type="submit">Søk</button>
    </form>
  );
}

export default function Home() {
  return (
    <>
      <ArtDefs />
      <RevealObserver />

      <section className="hero">
        <div className="wrap hero-copy">
          <h1 className="d1">Finn ut hva du kan bli.</h1>
          <p className="sub">Studier i Norge og i USA. Se krav, pris og hva Lånekassen dekker. Gratis.</p>
          <Search id="hero-q" />
        </div>
        <HeroScene>
          <svg className="ly gl birds" data-ly="birds" viewBox="0 140 1600 760" preserveAspectRatio="xMidYMax slice" aria-hidden="true" dangerouslySetInnerHTML={{ __html: birds }} />
          {heroGround.map((l) => (
            <div key={l.key} className="ly-wrap" dangerouslySetInnerHTML={{ __html: l.svg }} />
          ))}
        </HeroScene>
      </section>

      <section className="section wrap center" aria-labelledby="hvorfor">
        <h2 className="d2" id="hvorfor">Hjemme eller ute?</h2>
        <ul className="reasons">
          {REASONS.map((r) => (
            <li key={r.art} className="rv">
              <div className="reason-art" dangerouslySetInnerHTML={{ __html: vignettes[r.art] }} />
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section wrap center" aria-labelledby="usikker">
        <h2 className="d2" id="usikker">Vet du ikke hva du vil?</h2>
        <p className="sub">Helt vanlig. Fire raske spørsmål viser deg hvor du kan begynne.</p>
        <Link className="btn usikker-btn" href="/inspirasjon">Bli inspirert</Link>
      </section>

      <section className="section wrap center" aria-labelledby="fag">
        <h2 className="d2" id="fag">Hva vil du studere?</h2>
        <ul className="fields">
          {ACTIVE_FIELDS.map((f) => (
            <li key={f}>
              <Link href={`/utforsk?fagomrade=${encodeURIComponent(f)}`}>{f}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="stopp">
        <div className="wrap center">
          <h2 className="d2" id="stopp">Fire steg til studiet.</h2>
          <p className="sub">Enten du blir i Norge eller drar over havet.</p>
        </div>
        <Journey svg={journey} />
        <div className="wrap">
          <ol className="steps">
            {STEPS.map((s, i) => (
              <li key={s}>
                <span className="step-dot" aria-hidden="true" />
                <span className="step-n">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="lanekassen">
        <div className="center band-head">
          <h2 className="d2" id="lanekassen">Hva dekker Lånekassen?</h2>
          <p className="sub">Og hvor mye av det kan bli stipend.</p>
        </div>
        <LoanCalc />
      </section>

      <section className="band" aria-labelledby="karakterer">
        <div className="wrap">
          <div className="center band-head">
            <h2 className="d2" id="karakterer">Rekker karakterene?</h2>
            <p className="sub">Når du har funnet noe du liker: skriv inn snitt eller poeng.</p>
          </div>
          <GradeDemo ids={["ntnu-psykologi", "uio-informatikk", "uib-medisin", "ucla-psychology"]} />
        </div>
      </section>

      <section className="section wrap narrow" aria-labelledby="sporsmal">
        <h2 className="d2 center" id="sporsmal">Spørsmål.</h2>
        <div className="faqs">
          {FAQ.map(([q, a]) => (
            <details className="faq" key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="close" aria-labelledby="klar">
        <div className="wrap center">
          <h2 className="d2" id="klar">Hva vil du bli?</h2>
          <p className="sub">Kilde på alt. Lik rekkefølge for alle. Gratis for deg.</p>
          <Search id="end-q" />
        </div>
      </section>
    </>
  );
}
