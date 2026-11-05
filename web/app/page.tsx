import Link from "next/link";
import { ArtDefs } from "@/components/ArtDefs";
import { GradeHome } from "@/components/GradeHome";
import { HeroScene } from "@/components/HeroScene";
import { Journey } from "@/components/Journey";
import { RevealObserver } from "@/components/RevealObserver";
import { birds, heroGround, journey, vignettes } from "@/lib/art";
import { LoanCalc } from "@/components/LoanCalc";
import { ACTIVE_FIELDS, ACTIVE_THEMES, STUDY_ITEMS } from "@/lib/catalog";
import { FAQ } from "@/lib/data";
import "./home.css";

const REASONS: { art: keyof typeof vignettes; title: string; text: string }[] = [
  { art: "books", title: "I Norge", text: "Ingen skolepenger på offentlige universiteter, og familien i nærheten." },
  { art: "clock", title: "Idrett og studier", text: "I USA kan du konkurrere på høyt nivå mens du tar en grad." },
  { art: "bag", title: "Et nytt hverdagsliv", text: "Nytt land, nye venner, engelsk hele dagen." },
  { art: "globe", title: "Samme hjelp, uansett hvor", text: "Lånekassen gir støtte både hjemme og ute." },
];

const STEPS = ["Finn studiet", "Les deg opp", "Se pris og Lånekassen", "Søk"];

function Search({ id }: { id: string }) {
  return (
    <form className="search" role="search" action="/utforsk">
      <label htmlFor={id} className="sr-only">Hva vil du studere eller bli?</label>
      <input className="search-input" id={id} name="q" placeholder="Hva vil du studere eller bli?" autoComplete="off" />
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
          <p className="sub">Alle {STUDY_ITEMS.length.toLocaleString("nb-NO")} studier i Samordna opptak, og utvalgte i USA. Se hvor du kommer inn, hva det koster og hva Lånekassen dekker.</p>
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

      <section className="section wrap center" aria-labelledby="inn">
        <h2 className="d2" id="inn">Hvor kommer du inn?</h2>
        <p className="sub">Skriv inn snittet ditt og se hvor langt det rekker. Karakterene lagres ikke.</p>
        <GradeHome />
        <Link className="fields-more" href="/topp">Har du gode karakterer? Se de mest ettertraktede studiene</Link>
      </section>

      <section className="section wrap center" aria-labelledby="tema">
        <h2 className="d2" id="tema">Visste du at du kan studere dette?</h2>
        <ul className="fields">
          {ACTIVE_THEMES.map((t) => (
            <li key={t.slug}>
              <Link href={`/utforsk?tema=${t.slug}`}>{t.title}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="section wrap center" aria-labelledby="usikker">
        <h2 className="d2" id="usikker">Vet du ikke hva du vil?</h2>
        <p className="sub">Helt vanlig. Fortell med egne ord hva du liker, så leter vi gjennom alle studiene.</p>
        <Link className="btn usikker-btn" href="/inspirasjon">Bli inspirert</Link>
      </section>

      <section className="section wrap center" aria-labelledby="forstaa">
        <h2 className="d2" id="forstaa">Forstår du poengene?</h2>
        <p className="sub">Kvoter, krav og poenggrenser, forklart så det gir mening.</p>
        <Link className="btn alt usikker-btn" href="/forklart">Slik fungerer opptak</Link>
        <Link className="fields-more" href="/radgiver">Er du rådgiver? Se verktøyene dine</Link>
      </section>

      <section className="section wrap center" aria-labelledby="idrett">
        <h2 className="d2" id="idrett">Driver du med idrett?</h2>
        <p className="sub">I USA kan du studere og konkurrere på høyt nivå samtidig. Se hvordan det fungerer.</p>
        <Link className="btn alt usikker-btn" href="/idrett">Idrett og studier</Link>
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
        <Link className="fields-more" href="/universitet">Se alle skolene</Link>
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
