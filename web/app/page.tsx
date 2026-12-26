import Link from "next/link";
import { GradeHome } from "@/components/GradeHome";
import { Hero3D } from "@/components/Hero3D";
import { Journey } from "@/components/Journey";
import { Mini, Spot, THEME_MINI } from "@/components/Spots";
import { journey } from "@/lib/art";
import { RevealObserver } from "@/components/RevealObserver";
import { LoanCalc } from "@/components/LoanCalc";
import { ACTIVE_THEMES, STUDY_ITEMS } from "@/lib/catalog";
import { FAQ } from "@/lib/data";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";
import { SearchBox } from "@/components/SearchBox";
import { SUGGESTIONS } from "@/lib/suggest";
import { Team } from "@/components/Team";
import { Trust } from "@/components/Trust";
import "./home.css";

const NO_STUDIES = STUDY_ITEMS.filter((s) => s.country === "Norge").length;

// Gaps that shrink along a row, so it arrives as a wave and not one by one.
const WAVE = [0, 60, 105, 140, 165];

// On phones the front page is short: these links stand in for the sections that only wide screens show.
const MORE = [
  { href: "/forklart", title: "Slik fungerer opptak", text: "Kvoter, krav og poenggrenser" },
  { href: "/topp", title: "Mest ettertraktede studier", text: "For deg med gode karakterer" },
  { href: "/idrett", title: "Idrett og studier", text: "Studer og konkurrer i USA" },
];

const STEPS = ["Finn studiet", "Les deg opp", "Se pris og Lånekassen", "Søk"];

function Search({ id }: { id: string }) {
  return (
    <form className="search" role="search" action="/utforsk">
      <label htmlFor={id} className="sr-only">Hva vil du studere eller bli?</label>
      <SearchBox id={id} suggestions={SUGGESTIONS} placeholder="Hva vil du studere eller bli?" />
      <button className="btn" type="submit">
        <span className="search-word">Søk</span>
        <svg className="search-ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
      </button>
    </form>
  );
}

export default function Home() {
  return (
    <>
      {/* Lets search engines offer a search box for Frem straight in the results. */}
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "Frem",
        url: SITE_URL,
        inLanguage: "nb",
        potentialAction: { "@type": "SearchAction", target: `${SITE_URL}/utforsk?q={search_term_string}`, "query-input": "required name=search_term_string" },
      }} />
      <RevealObserver />

      <section className="hero">
        <Hero3D film />
        <div className="wrap hero-copy">
          <h1 className="d1">Finn studiet ditt, og se om karakterene rekker.</h1>
          <p className="sub">Alle {NO_STUDIES.toLocaleString("nb-NO")} studiene i Samordna opptak. Gratis.</p>
          <nav className="who" aria-label="Er du elev eller foresatt?">
            <Link className="btn hero-main" href="/usikker"><b>Jeg er elev</b><span>Finn studiet mitt</span></Link>
            <Link className="btn hero-main second" href="/foresatte"><b>Jeg er foresatt</b><span>Fakta om å studere</span></Link>
          </nav>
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
          <Link className="fields-more phone-only" href="/utforsk">Se alle fagområdene</Link>
        </div>
      </section>

      <section className="band wrap feature" aria-labelledby="inn">
        <div className="feature-text">
          <h2 className="d2" id="inn">Hvor kommer du inn?</h2>
          <p className="sub">Skriv inn snittet ditt og se hvor langt det rekker. Karakterene lagres ikke, med mindre du selv velger det.</p>
          <GradeHome />
          <Link className="fields-more wide-only" href="/topp">Har du gode karakterer? Se de mest ettertraktede studiene</Link>
        </div>
        <Spot name="desk" />
      </section>

      <nav className="band wrap more phone-only" aria-labelledby="mer">
        <h2 className="d2" id="mer">Mer hjelp.</h2>
        <ul className="more-list">
          {MORE.map((m) => (
            <li key={m.href}>
              <Link href={m.href}>
                <span><b>{m.title}</b><small>{m.text}</small></span>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section className="band tinted wide-only" aria-labelledby="usikker">
        <div className="wrap feature flip">
          <Spot name="clouds" />
          <div className="feature-text">
            <h2 className="d2" id="usikker">Vet du ikke hva du vil?</h2>
            <p className="sub">Helt vanlig. Fortell med egne ord hva du liker, så leter vi gjennom alle studiene.</p>
            <Link className="btn usikker-btn" href="/usikker">Finn noe som passer</Link>
          </div>
        </div>
      </section>

      <section className="band wide-only" aria-labelledby="idrett">
        <div className="wrap feature">
          <div className="feature-text">
            <h2 className="d2" id="idrett">Driver du med idrett?</h2>
            <p className="sub">I USA kan du studere og konkurrere på høyt nivå samtidig. Se hvordan det fungerer.</p>
            <Link className="btn usikker-btn" href="/idrett">Idrett og studier</Link>
          </div>
          <Spot name="run" />
        </div>
      </section>

      <section className="band tinted wide-only" aria-labelledby="forstaa">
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

      <section className="band wide-only" aria-labelledby="stopp">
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

      <section className="band wrap wide-only" aria-labelledby="lanekassen">
        <div className="feature band-head">
          <div className="feature-text">
            <h2 className="d2" id="lanekassen">Hva dekker Lånekassen?</h2>
            <p className="sub">Og hvor mye av det kan bli stipend.</p>
          </div>
          <Spot name="jar" />
        </div>
        <LoanCalc />
      </section>

      <section className="band tinted" aria-labelledby="team">
        <div className="wrap">
          <Team headingId="team" more />
        </div>
      </section>

      <section className="band wrap" aria-labelledby="kilder">
        <Trust headingId="kilder" />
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

      <section className="band band-deep close wide-only" aria-labelledby="klar">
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
