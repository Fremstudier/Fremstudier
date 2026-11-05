import type { Metadata } from "next";
import Link from "next/link";
import { CHANGES, GUIDE, RULES_2028 } from "@/lib/guide";
import { Spot } from "@/components/Spots";

export const metadata: Metadata = {
  title: "Slik fungerer opptak | Frem",
  description: "Poeng, kvoter, krav og grader forklart enkelt, med kilde på alt.",
};

export default function GuidePage() {
  return (
    <div className="wrap page narrow-page">
      <header className="page-head">
        <h1 className="d2">Slik fungerer opptak.</h1>
        <p className="sub">Alle ordene du møter på veien, forklart enkelt.</p>
        <Spot name="board" />
      </header>

      <nav className="toc" aria-label="Innhold">
        <ul className="field-filter">
          {GUIDE.map((s) => <li key={s.slug}><a href={`#${s.slug}`}>{s.title}</a></li>)}
          <li><a href="#endringer">Endringer</a></li>
        </ul>
      </nav>

      {GUIDE.map((s) => (
        <section key={s.slug} id={s.slug} className="guide-section" aria-labelledby={`h-${s.slug}`}>
          <h2 className="d3" id={`h-${s.slug}`}>{s.title}</h2>
          <p className="muted">{s.lead}</p>
          <dl className="guide-list">
            {s.entries.map((e) => (
              <div key={e.slug} id={e.slug}>
                <dt>{e.title}</dt>
                <dd>
                  {e.text}
                  {e.source && <span className="small muted guide-src">Kilde: <a href={e.source.url} target="_blank" rel="noopener">{e.source.label}</a></span>}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}

      <section id="endringer" className="guide-section" aria-labelledby="h-endringer">
        <h2 className="d3" id="h-endringer">Reglene endres</h2>
        <p className="muted">Poengene regnes annerledes fra 2028. Det påvirker hvilke fag det lønner seg å velge nå.</p>
        {CHANGES.map((c) => (
          <div key={c.when} className="guide-change">
            <h3 className="sec-h">{c.when}</h3>
            <ul className="plain-list">{c.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        ))}
        <p className="small muted">Kilde: <a href={RULES_2028.url} target="_blank" rel="noopener">{RULES_2028.label}</a>. Sjekk alltid Samordna opptak for det året du søker.</p>
      </section>

      <p className="small muted guide-foot">Kontrollert 04.11.2026. Er du rådgiver? <Link href="/radgiver">Se verktøyene dine</Link>.</p>
    </div>
  );
}
