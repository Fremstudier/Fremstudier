"use client";

import { useState } from "react";

export type Folk = { name: string; county: string; url: string; students: number | null; christian: boolean; lines: string[] };

const PAGE = 20;

// Search on the line names too: most people look for a subject, not a school.
export function FolkList({ schools }: { schools: Folk[] }) {
  const [q, setQ] = useState("");
  const [county, setCounty] = useState("");
  const [shown, setShown] = useState(PAGE);
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const counties = [...new Set(schools.map((s) => s.county))].filter(Boolean).sort((a, b) => a.localeCompare(b, "nb"));
  const list = schools.flatMap((s) => {
    if (county && s.county !== county) return [];
    const hits = s.lines.filter((l) => words.length && words.every((w) => l.toLowerCase().includes(w)));
    if (words.length && !hits.length && !words.every((w) => `${s.name} ${s.county}`.toLowerCase().includes(w))) return [];
    return [{ s, hits }];
  });
  return (
    <div className="folk">
      <div className="folk-filters">
        <div className="field">
          <label htmlFor="folk-q">Søk etter linje eller skole</label>
          <input className="input" id="folk-q" type="search" autoComplete="off" placeholder="For eksempel friluftsliv" value={q} onChange={(e) => { setQ(e.target.value); setShown(PAGE); }} />
        </div>
        <div className="field">
          <label htmlFor="folk-county">Fylke</label>
          <select className="input select" id="folk-county" value={county} onChange={(e) => { setCounty(e.target.value); setShown(PAGE); }}>
            <option value="">Hele landet</option>
            {counties.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>
      <p className="small muted" aria-live="polite">{list.length} folkehøgskoler</p>
      <ul className="study-list">
        {list.slice(0, shown).map(({ s, hits }) => (
          <li key={s.url}>
            <a className="study-row" href={s.url} target="_blank" rel="noopener">
              <span className="study-main">
                <b>{s.name}</b>
                <span>{s.county} · {s.lines.length} linjer{s.christian ? " · kristen profil" : ""}</span>
                <span>{(hits.length ? hits : s.lines).slice(0, 4).join(", ")}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      {shown < list.length && <button className="btn alt more-btn" type="button" onClick={() => setShown(shown + PAGE)}>Vis flere ({list.length - shown} igjen)</button>}
    </div>
  );
}
