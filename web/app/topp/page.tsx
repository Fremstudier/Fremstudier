import type { Metadata } from "next";
import Link from "next/link";
import { Disclosure } from "@/components/Disclosure";
import { ACTIVE_FIELDS, SO_META, topCompletion, topSchools, topStudies, uniById } from "@/lib/catalog";
import { DBH_SOURCE, fmtGrade } from "@/lib/data";
import { Spot } from "@/components/Spots";

export const metadata: Metadata = {
  title: "De mest ettertraktede studiene | Frem",
  description: "For deg med gode karakterer: studiene og skolene med høyest poenggrenser i Norge.",
};

const schools = topSchools();

export default function ToppPage() {
  return (
    <div className="wrap page narrow-page">
      <header className="page-head">
        <h1 className="d2">Har du gode karakterer?</h1>
        <p className="sub">Her er studiene som er vanskeligst å komme inn på, og skolene med høyest poenggrenser.</p>
        <Spot name="summit" />
      </header>

      <p className="muted topp-note">
        Poenggrensen viser hvor mange som vil inn, ikke hvor godt studiet er. Høyt krav betyr ettertraktet, og et annet studium kan passe deg bedre.
        Tallene er fra førstegangsvitnemål i {SO_META.cutoffYear}, og betalt synlighet påvirker aldri denne listen.
      </p>

      <div className="disc-list">
        <Disclosure title="Skolene med høyest poenggrenser" hint="Middelverdi for studiene ved skolen" open>
          <ol className="rank-list">
            {schools.map((s) => (
              <li key={s.id}>
                <Link href={`/universitet/${s.id}`}>{s.name}</Link>
                <span className="muted">{fmtGrade(s.median)} poeng · {s.count} studier med poenggrense</span>
              </li>
            ))}
          </ol>
          <p className="small muted">Bare skoler med minst fem studier med poenggrense er med. Tallet er middelverdien (medianen).</p>
        </Disclosure>

        {ACTIVE_FIELDS.map((f) => {
          const top = topStudies(f);
          if (!top.length) return null;
          return (
            <Disclosure key={f} title={f} hint={`Høyest: ${top[0].name}, ${fmtGrade(top[0].points!)} poeng`}>
              <ol className="rank-list">
                {top.map((p) => (
                  <li key={p.id}>
                    <Link href={`/studie/${p.id}`}>{p.name}</Link>
                    <span className="muted">{uniById(p.uni).name}{p.loc ? `, ${p.loc}` : ""} · {fmtGrade(p.points!)} poeng</span>
                  </li>
                ))}
              </ol>
              {topCompletion(f, 3).length > 0 && (
                <>
                  <h2 className="sec-h">Her fullfører flest på normert tid</h2>
                  <ol className="rank-list">
                    {topCompletion(f, 3).map((p) => (
                      <li key={p.id}>
                        <Link href={`/studie/${p.id}`}>{p.name}</Link>
                        <span className="muted">{uniById(p.uni).name} · {p.done} % fullfører</span>
                      </li>
                    ))}
                  </ol>
                  <p className="small muted">Kilde: <a href={DBH_SOURCE.url} target="_blank" rel="noopener">{DBH_SOURCE.label}</a>.</p>
                </>
              )}
            </Disclosure>
          );
        })}

        <p className="small"><Link href="/usa">Vil du heller studere i USA? Se hvordan det fungerer, og universitetene Lånekassen gir ekstra stipend til</Link></p>
      </div>
    </div>
  );
}
