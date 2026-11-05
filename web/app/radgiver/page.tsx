import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AdvisorList } from "@/components/AdvisorList";
import { Disclosure } from "@/components/Disclosure";
import { PointsCalc } from "@/components/PointsCalc";
import { PROGRAMS, SO_META } from "@/lib/catalog";
import { DBH_SOURCE } from "@/lib/data";
import { CHANGES, RULES_2028, YEAR_WHEEL } from "@/lib/guide";
import { REQS, REQ_GROUPS, REQ_SOURCE, type ReqGroup } from "@/lib/requirements";
import { Spot } from "@/components/Spots";

export const metadata: Metadata = {
  title: "For rådgivere | Frem",
  description: "Poengkalkulator, samtaleark, krav, frister og regelendringer for rådgivere i videregående skole.",
};

const count = (code: string) => PROGRAMS.filter((p) => p.reqCode === code).length;
const groups = (Object.keys(REQ_GROUPS) as ReqGroup[]).map((g) => ({
  group: g,
  codes: Object.entries(REQS).filter(([c, r]) => r.group === g && count(c) > 0).sort((a, b) => count(b[0]) - count(a[0])),
}));

export default function AdvisorPage() {
  return (
    <div className="wrap page advisor">
      <header className="page-head no-print">
        <h1 className="d2">For rådgivere.</h1>
        <p className="sub">Regn poeng, sett opp en liste med eleven, og finn svarene på det du får spørsmål om. Ingen innlogging, og ingenting om elevene lagres.</p>
        <Spot name="advisor" />
      </header>

      <nav className="toc no-print" aria-label="Innhold">
        <ul className="field-filter">
          <li><a href="#poeng">Poengkalkulator</a></li>
          <li><a href="#liste">Samtaleark</a></li>
          <li><a href="#krav">Hvem krever hva</a></li>
          <li><a href="#aret">Året</a></li>
          <li><a href="#endringer">Endringer</a></li>
          <li><a href="#timen">I timen</a></li>
        </ul>
      </nav>

      <section id="poeng" className="guide-section no-print" aria-labelledby="h-poeng">
        <h2 className="d3" id="h-poeng">Poengkalkulator</h2>
        <p className="muted">Se hva eleven står med i dag, og hva det blir med reglene fra 2028. Nyttig når Vg1 og Vg2 skal velge fag.</p>
        <PointsCalc />
      </section>

      <section id="liste" className="guide-section" aria-labelledby="h-liste">
        <h2 className="d3 no-print" id="h-liste">Samtaleark</h2>
        <p className="muted no-print">Legg til studiene dere snakker om. Da får du krav, grenser og frister side om side, klart til å skrive ut.</p>
        <Suspense fallback={<p className="muted">Laster …</p>}>
          <AdvisorList />
        </Suspense>
      </section>

      <section id="krav" className="guide-section no-print" aria-labelledby="h-krav">
        <h2 className="d3" id="h-krav">Hvem krever hva</h2>
        <p className="muted">Alle spesielle krav i {PROGRAMS.filter((p) => p.reqCode && REQS[p.reqCode]).length} studier. Trykk på antallet for å se studiene.</p>
        <div className="disc-list">
          {groups.map(({ group, codes }) => (
            <Disclosure key={group} title={REQ_GROUPS[group]} hint={`${codes.reduce((n, [c]) => n + count(c), 0)} studier`}>
              <ul className="req-list">
                {codes.map(([code, r]) => (
                  <li key={code}>
                    <span>{r.text} <span className="muted small">{code}</span></span>
                    <Link href={`/utforsk?krav=${encodeURIComponent(code)}`}>{count(code)} studier</Link>
                  </li>
                ))}
              </ul>
            </Disclosure>
          ))}
        </div>
        <p className="small muted">Forkortet av Frem. Fritak og full ordlyd står i <a href={REQ_SOURCE} target="_blank" rel="noopener">Samordna opptaks liste over kravkoder</a>.</p>
      </section>

      <section id="aret" className="guide-section no-print" aria-labelledby="h-aret">
        <h2 className="d3" id="h-aret">Året med Samordna opptak</h2>
        <ol className="wheel">
          {YEAR_WHEEL.map(([d, t]) => <li key={d}><b>{d}</b><span>{t}</span></li>)}
        </ol>
        <p className="small muted">Datoene er fra opptaket i 2026. Sjekk årets datoer hos <a href="https://www.samordnaopptak.no/universitet-og-hogskole/tidsfrister/" target="_blank" rel="noopener">Samordna opptak</a>.</p>
      </section>

      <section id="endringer" className="guide-section no-print" aria-labelledby="h-end">
        <h2 className="d3" id="h-end">Regelendringene</h2>
        {CHANGES.map((c) => (
          <div key={c.when} className="guide-change">
            <h3 className="sec-h">{c.when}</h3>
            <ul className="plain-list">{c.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        ))}
        <p className="small muted">Kilde: <a href={RULES_2028.url} target="_blank" rel="noopener">{RULES_2028.label}</a>.</p>
      </section>

      <section id="timen" className="guide-section no-print" aria-labelledby="h-timen">
        <h2 className="d3" id="h-timen">I timen</h2>
        <ul className="plain-list">
          <li><b>Vis en film.</b> Hvert studium har en kort animasjonsfilm som kan vises på storskjerm. Trykk pause når dere vil snakke om noe.</li>
          <li><b>Finn tre du ikke kjente.</b> La elevene åpne <Link href="/utforsk">Utforsk</Link>, velge et tema og finne tre studier de aldri har hørt om.</li>
          <li><b>Regn på egne poeng.</b> Gå gjennom <Link href="/forklart#poeng">slik regnes poeng</Link> sammen. Elevene kan prøve seg i <Link href="/utforsk?vis=karakterer">søket</Link> uten at noe lagres.</li>
          <li><b>Start med yrket.</b> Mange vet hva de vil bli, men ikke hva de må studere. <Link href="/yrke">Yrkessidene</Link> viser veien dit.</li>
          <li><b>Start med testen.</b> For dem som ikke vet hva de vil, gir <Link href="/inspirasjon">inspirasjonstesten</Link> et sted å begynne.</li>
        </ul>
      </section>

      <section className="guide-section no-print" aria-labelledby="h-data">
        <h2 className="d3" id="h-data">Hvor tallene kommer fra</h2>
        <ul className="plain-list">
          <li>Fagskoler: Samordna opptak. Folkehøgskoler: <a href="https://www.folkehogskole.no/" target="_blank" rel="noopener">folkehogskole.no</a>.</li>
          <li>Studier, krav og poenggrenser: Samordna opptak, studieoversikten {SO_META.admission}. Grensene for 2026 er fra hovedopptaket i <a href="https://www.samordnaopptak.no/universitet-og-hogskole/poengberegning/poenggrenser.html" target="_blank" rel="noopener">Samordna opptaks rapport</a>.</li>
          <li>Søkere, førstevalg, plasser og tilbud 2021–2026: <a href="https://hkdir.no/sokertall-fra-samordna-opptak-til-nedlasting" target="_blank" rel="noopener">Samordna opptak og HK-dir</a>.</li>
          <li>Fullføring og frafall: <a href={DBH_SOURCE.url} target="_blank" rel="noopener">DBH</a>, for 478 studier.</li>
          <li>Lånekassen-tall: Lånekassen, studieåret 2026–2027.</li>
        </ul>
        <p className="small muted">Frem gir veiledning. Samordna opptak og skolene har alltid siste ord.</p>
      </section>
    </div>
  );
}
