"use client";

import Link from "next/link";
import { useState } from "react";
import { US_PROGRAMS, usUniById } from "@/lib/data";
import { ALL_SPORTS, SPORT_SCHOOLS } from "@/lib/sport";

const GENDER = { Herrer: "Herrelag", Damer: "Damelag", Begge: "Herre- og damelag" } as const;

// Pick a sport, see which pilot schools have a team in it.
export function SportCheck() {
  const [sport, setSport] = useState("");
  const hits = sport ? SPORT_SCHOOLS.filter((s) => s.teams.some((t) => t.sport === sport)) : [];

  return (
    <div className="sport-check">
      <div className="field">
        <label htmlFor="sport">Hvilken idrett driver du med?</label>
        <select className="input select sport-select" id="sport" value={sport} onChange={(e) => setSport(e.target.value)}>
          <option value="">Velg idrett</option>
          {ALL_SPORTS.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <span className="hint">Viser skolene i piloten: UCLA, UT Austin og University of Washington.</span>
      </div>

      {sport && (
        <div aria-live="polite">
          {hits.length ? (
            <ul className="study-list">
              {hits.map((s) => {
                const u = usUniById(s.uni);
                const team = s.teams.find((t) => t.sport === sport)!;
                const studies = US_PROGRAMS.filter((p) => p.uni === s.uni);
                return (
                  <li key={s.uni} className="sport-hit">
                    <div className="sport-hit-top">
                      <b><Link href={`/universitet/${u.id}`}>{u.name}</Link></b>
                      <span className="muted">{s.division} · {s.conference} · {GENDER[team.gender]}</span>
                    </div>
                    <p className="small">
                      <a href={s.site} target="_blank" rel="noopener">Idrettssiden til {u.name.split(" (")[0]}</a>
                      {studies.length > 0 && <> · Studier her: {studies.map((p, i) => (
                        <span key={p.id}>{i > 0 && ", "}<Link href={`/studie/${p.id}`}>{p.name}</Link></span>
                      ))}</>}
                    </p>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="muted">Ingen av skolene i piloten har {sport.toLowerCase()} som universitetsidrett.</p>
          )}
        </div>
      )}
    </div>
  );
}
