"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import posthog from "posthog-js";
import { useEffect, useState } from "react";
import type { LimitRow } from "./GradeHome";
import { CompareTable, type CompareRow } from "./SavedList";

const MAX = 12;

// A list of studies to go through with a student. The list lives in the link, so it
// can be shared with the student. It holds study ids only, never anything about them.
export function AdvisorList() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const ids = (params.get("liste") ?? "").split(",").filter(Boolean);
  const key = ids.join(",");
  const [q, setQ] = useState("");
  const [all, setAll] = useState<LimitRow[] | null>(null);
  const [rows, setRows] = useState<CompareRow[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!key) return;
    let live = true;
    fetch(`/api/studier?ids=${encodeURIComponent(key)}`).then((r) => r.json()).then((d: CompareRow[]) => { if (live) setRows(d); }).catch(() => {});
    return () => { live = false; };
  }, [key]);

  const update = (next: string[]) => {
    const url = new URLSearchParams(params.toString());
    if (next.length) url.set("liste", next.join(","));
    else url.delete("liste");
    setCopied(false);
    router.replace(`${pathname}${url.size ? `?${url}` : ""}#liste`, { scroll: false });
  };

  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const hits = words.length && all
    ? all.filter((r) => !ids.includes(r[0]) && words.every((w) => `${r[1]} ${r[2]} ${r[5]} ${r[6]}`.toLowerCase().includes(w))).slice(0, 6)
    : [];
  const shown = ids.length ? rows.filter((r) => ids.includes(r.id)) : [];

  const load = () => {
    if (!all) fetch("/api/grenser").then((r) => r.json()).then(setAll).catch(() => {});
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      posthog.capture("advisor_list_shared", { study_count: ids.length });
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="adv-list">
      <div className="no-print">
        <div className="field">
          <label htmlFor="adv-q">Legg til studier</label>
          <input className="input" id="adv-q" type="search" autoComplete="off" placeholder="Søk etter studium eller skole" value={q} onFocus={load} onChange={(e) => { load(); setQ(e.target.value); }} />
        </div>
        {hits.length > 0 && (
          <ul className="adv-hits">
            {hits.map((r) => (
              <li key={r[0]}>
                <button type="button" disabled={ids.length >= MAX} onClick={() => {
                  posthog.capture("advisor_list_study_added", { study_id: r[0], study_count: ids.length + 1 });
                  update([...ids, r[0]]);
                  setQ("");
                }}>
                  <b>{r[1]}</b><span className="muted">{r[2]}, {r[5]}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
        {words.length > 0 && all && !hits.length && <p className="small muted">Ingen treff. Prøv et kortere ord.</p>}
      </div>

      {shown.length > 0 && (
        <>
          <p className="print-only print-title">Studier vi har snakket om</p>
          <CompareTable rows={shown} onRemove={(id) => update(ids.filter((x) => x !== id))} />
          <div className="adv-actions no-print">
            <button className="btn" type="button" onClick={() => {
              posthog.capture("advisor_list_printed", { study_count: ids.length });
              window.print();
            }}>Skriv ut samtaleark</button>
            <button className="btn alt" type="button" onClick={copy}>{copied ? "Lenken er kopiert" : "Kopier lenke til eleven"}</button>
          </div>
          <div className="print-only print-notes">
            <p>Neste steg:</p><span /><span /><span />
            <p className="small">Poenggrensene viser fjorårets opptak og endrer seg. Skolen avgjør hvem som får plass. Laget med Frem.</p>
          </div>
        </>
      )}
      {!ids.length && <p className="small muted">Listen ligger i lenken på denne siden. Den inneholder bare studiene, ingenting om eleven.</p>}
    </div>
  );
}
