"use client";

import Link from "next/link";
import posthog from "posthog-js";
import { useEffect, useState, useSyncExternalStore } from "react";
import { removeSaved, savedSnapshot, subscribeSaved } from "@/lib/saved";

export type CompareRow = {
  id: string; name: string; uniName: string; place: string; country: string; degree: string; field: string;
  cutoff: string; cutoffOrd: string | null; trend: string | null; firstPer: string | null; req: string; deadline: string; price: string; places: number | null; done: string | null;
};

const ROWS: [keyof CompareRow, string][] = [
  ["degree", "Grad"], ["place", "Sted"], ["cutoff", "Poenggrense 2026, førstegang"], ["cutoffOrd", "Poenggrense 2026, ordinær"], ["trend", "Utvikling"], ["firstPer", "Førstevalg per plass 2026"], ["req", "Krav"],
  ["done", "Fullfører på normert tid"], ["deadline", "Søknadsfrist"], ["price", "Skolepenger"], ["places", "Studieplasser 2026"],
];

const empty: never[] = [];

export function CompareTable({ rows, onRemove }: { rows: CompareRow[]; onRemove: (id: string) => void }) {
  return (
    <div className="compare" role="region" aria-label="Sammenligning" tabIndex={0}>
      <table>
        <thead>
          <tr>
            <th scope="col"><span className="sr-only">Egenskap</span></th>
            {rows.map((r) => (
              <th key={r.id} scope="col">
                <Link href={`/studie/${r.id}`}>{r.name}</Link>
                <span className="muted">{r.uniName}{r.place && !r.uniName.includes(r.place) ? `, ${r.place}` : ""}</span>
                <button type="button" className="link-btn no-print" onClick={() => {
                  posthog.capture("study_comparison_removed", { study_id: r.id });
                  onRemove(r.id);
                }}>Fjern</button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map(([k, label]) => (
            <tr key={k}>
              <th scope="row">{label}</th>
              {rows.map((r) => <td key={r.id}>{r[k] ?? "Ikke oppgitt"}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Saved studies side by side. The list lives in this browser only.
export function SavedList() {
  const saved = useSyncExternalStore(subscribeSaved, savedSnapshot, () => empty);
  const [rows, setRows] = useState<CompareRow[] | null>(null);
  const ids = saved.map((s) => s.id).join(",");

  useEffect(() => {
    if (!ids) return;
    let live = true;
    fetch(`/api/studier?ids=${encodeURIComponent(ids)}`).then((r) => r.json()).then((d: CompareRow[]) => { if (live) setRows(d); }).catch(() => {});
    return () => { live = false; };
  }, [ids]);

  if (!saved.length) {
    return (
      <div className="empty">
        <h2 className="d3">Du har ikke lagret noe ennå.</h2>
        <p className="muted">Trykk «Lagre» på et studium, så havner det her. Da kan du sammenligne dem side om side.</p>
        <Link className="btn" href="/utforsk">Utforsk studier</Link>
      </div>
    );
  }

  const shown = (rows ?? []).filter((r) => saved.some((s) => s.id === r.id));

  return (
    <div className="saved">
      <CompareTable rows={shown} onRemove={removeSaved} />
      <p className="small muted">Listen er lagret i denne nettleseren. For å sammenligne henter vi fakta om studiene, men ingenting om deg. Poenggrensene er fra 2026 og endrer seg hvert år.</p>
    </div>
  );
}
