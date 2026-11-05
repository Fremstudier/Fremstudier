import Link from "next/link";
import { GradeHome } from "@/components/GradeHome";
import { Hero3D } from "@/components/Hero3D";
import { Journey } from "@/components/Journey";
import { Mini, Spot, THEME_MINI } from "@/components/Spots";
import { journey, vignettes } from "@/lib/art";
import { RevealObserver } from "@/components/RevealObserver";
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

const NO_STUDIES = STUDY_ITEMS.filter((s) => s.country === "Norge").length;

// Gaps that shrink along a row, so it arrives as a wave and not one by one.
const WAVE = [0, 60, 105, 140, 165];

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
      <RevealObserver />

      <section className="hero">
        <Hero3D />
        <div className="wrap hero-copy">
          <h1 className="d1">Finn ut hva du kan bli.</h1>
          <p className="sub">Se hva du kan studere, hvor du kommer inn og hva det koster. Alle {NO_STUDIES.toLocaleString("nb-NO")} studiene i Samordna opptak, pluss noen i USA.</p>
          <Search id="hero-q" />
        </div>
      </section>

      <section className="band" aria-labelledby="tema">
        <div className="wrap center">
          <h2 className="d2" id="tema">Visste du at du kan studere dette?</h2>
          <ul className="tiles">
            {ACTIVE_THEMES.map((t, i) => (
              <li key={t.slug} className="rv" data-delay={WAVE[i % WAVE.length]}>
                <Link href={`/utforsk?tema=${t.slug}`}>
                  <Mini name={THEME_MINI[t.slug]} />
                  <b>{t.title}</b>
                  <span>{t.count} studier</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band wrap feature" aria-labelledby="inn">
        <div className="feature-text">
          <h2 className="d2" id="inn">Hvor kommer du inn?</h2>
          <p className="sub">Skriv inn snittet ditt og se hvor langt det rekker. Karakterene lagres ikke.</p>
          <GradeHome />
          <Link className="fields-more" href="/topp">Har du gode karakterer? Se de mest ettertraktede studiene</Link>
        </div>
        <Spot name="desk" />
      </section>

      <section className="band tinted" aria-labelledby="usikker">
        <div className="wrap feature flip">
          <Spot name="clouds" />
          <div className="feature-text">
            <h2 className="d2" id="usikker">Vet du ikke hva du vil?</h2>
            <p className="sub">Helt vanlig. Fortell med egne ord hva du liker, så leter vi gjennom alle studiene.</p>
            <Link className="btn usikker-btn" href="/inspirasjon">Bli inspirert</Link>
          </div>
        </div>
      </section>

      <section className="band wrap center" aria-labelledby="hvorfor">
        <h2 className="d2" id="hvorfor">Hjemme eller ute?</h2>
        <ul className="reasons">
          {REASONS.map((r, i) => (
            <li key={r.title} className="rv" data-delay={WAVE[i]}>
              <div className="reason-art" dangerouslySetInnerHTML={{ __html: vignettes[r.art] }} />
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="band tinted" aria-labelledby="idrett">
        <div className="wrap feature">
          <div className="feature-text">
            <h2 className="d2" id="idrett">Driver du med idrett?</h2>
            <p className="sub">I USA kan du studere og konkurrere på høyt nivå samtidig. Se hvordan det fungerer.</p>
            <Link className="btn usikker-btn" href="/idrett">Idrett og studier</Link>
          </div>
          <Spot name="run" />
        </div>
      </section>

      <section className="band wrap center" aria-labelledby="fag">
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

      <section className="band" aria-labelledby="forstaa">
        <div className="wrap feature flip">
          <Spot name="board" />
          <div className="feature-text">
            <h2 className="d2" id="forstaa">Hva betyr egentlig poengene?</h2>
            <p className="sub">Kvoter, krav og poenggrenser, forklart så det gir mening.</p>
            <Link className="btn usikker-btn" href="/forklart">Slik fungerer opptak</Link>
            <Link className="fields-more" href="/radgiver">Er du rådgiver? Se verktøyene dine</Link>
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="stopp">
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

      <section className="band wrap" aria-labelledby="lanekassen">
        <div className="feature band-head">
          <div className="feature-text">
            <h2 className="d2" id="lanekassen">Hva dekker Lånekassen?</h2>
            <p className="sub">Og hvor mye av det kan bli stipend.</p>
          </div>
          <Spot name="jar" />
        </div>
        <LoanCalc />
      </section>

      <section className="band wrap narrow" aria-labelledby="sporsmal">
        <h2 className="d2 center" id="sporsmal">Det folk lurer på.</h2>
        <div className="faqs">
          {FAQ.map(([q, a]) => (
            <details className="faq" key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="band band-deep close" aria-labelledby="klar">
        <div className="wrap center">
          <Spot name="boat" />
          <h2 className="d2" id="klar">Hva vil du bli?</h2>
          <p className="sub">Kilde på alt. Lik rekkefølge for alle. Gratis for deg.</p>
          <Search id="end-q" />
        </div>
      </section>
    </>
  );
}
