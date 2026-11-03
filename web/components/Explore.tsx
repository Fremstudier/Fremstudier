"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { ACTIVE_FIELDS, PHOTOS, PROGRAMS, uniById, type Country } from "@/lib/data";
import { CampusThumb } from "./CampusPhoto";

const COUNTRIES: (Country | "")[] = ["", "Norge", "USA"];

// Filters live in the URL so a search can be shared and the back button works.
// Order is always A–Å; paid visibility never changes it.
export function Explore() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const q = params.get("q") ?? "";
  const field = params.get("fagomrade") ?? "";
  const country = (params.get("land") ?? "") as Country | "";
  const [showFilters, setShowFilters] = useState(false);
  const active = [country, field].filter(Boolean).length;

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    router.replace(`${pathname}${next.size ? `?${next}` : ""}`, { scroll: false });
  };

  const needle = q.trim().toLowerCase();
  const list = PROGRAMS.filter((p) => {
    const u = uniById(p.uni);
    if (field && p.field !== field) return false;
    if (country && u.country !== country) return false;
    if (needle && !`${p.name} ${p.field} ${u.name} ${u.city} ${p.careers.join(" ")}`.toLowerCase().includes(needle)) return false;
    return true;
  }).sort((a, b) => a.name.localeCompare(b.name, "nb") || uniById(a.uni).name.localeCompare(uniById(b.uni).name, "nb"));

  return (
    <div className="explore">
      <div className="filters">
        <div className="field filter-q">
          <label htmlFor="q" className="sr-only">Søk</label>
          <input className="input" id="q" type="search" value={q} placeholder="Søk etter studium, yrke eller by" autoComplete="off" onChange={(e) => set("q", e.target.value)} />
        </div>
        <button className="btn alt filter-btn" type="button" aria-expanded={showFilters} aria-controls="filter-panel" onClick={() => setShowFilters(!showFilters)}>
          Filtrer{active ? ` (${active})` : ""}
        </button>
      </div>

      {showFilters && (
        <div className="filter-panel" id="filter-panel">
          <div className="filter-group">
            <p className="filter-label">Land</p>
            <div className="seg" role="group" aria-label="Land">
              {COUNTRIES.map((c) => (
                <button key={c || "alle"} type="button" aria-pressed={country === c} onClick={() => set("land", c)}>
                  {c || "Alle"}
                </button>
              ))}
            </div>
          </div>
          <div className="filter-group">
            <p className="filter-label">Fagområde</p>
            <ul className="field-filter" aria-label="Fagområde">
              <li><button type="button" aria-pressed={!field} onClick={() => set("fagomrade", "")}>Alle</button></li>
              {ACTIVE_FIELDS.map((f) => (
                <li key={f}><button type="button" aria-pressed={field === f} onClick={() => set("fagomrade", f)}>{f}</button></li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {!showFilters && active > 0 && (
        <ul className="active-filters" aria-label="Aktive filtre">
          {country && <li><button type="button" onClick={() => set("land", "")}>{country} <span aria-hidden="true">×</span><span className="sr-only">, fjern</span></button></li>}
          {field && <li><button type="button" onClick={() => set("fagomrade", "")}>{field} <span aria-hidden="true">×</span><span className="sr-only">, fjern</span></button></li>}
        </ul>
      )}

      <p className="small muted" aria-live="polite">
        {list.length} studier · sortert A–Å
      </p>

      {list.length ? (
        <ul className="study-list">
          {list.map((p) => {
            const u = uniById(p.uni);
            return (
              <li key={p.id}>
                <Link className="study-row has-thumb" href={`/studie/${p.id}`}>
                  {PHOTOS[u.id] && <CampusThumb photo={PHOTOS[u.id]} />}
                  <span className="study-main">
                    <b>{p.name}</b>
                    <span>{u.name}</span>
                  </span>
                  <span className="study-meta"><span>{u.country}</span></span>
                  <svg className="ico chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="empty">
          <h2 className="d3">Ingen studier passer akkurat nå.</h2>
          <p className="muted">Fjern et filter, eller søk bredere. Usikker på hva du vil? <Link href="/inspirasjon">Prøv inspirasjonstesten</Link>.</p>
          <button className="btn alt" type="button" onClick={() => router.replace(pathname, { scroll: false })}>Fjern alle filtre</button>
        </div>
      )}
    </div>
  );
}
