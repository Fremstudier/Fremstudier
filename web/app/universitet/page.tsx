import type { Metadata } from "next";
import Link from "next/link";
import { CampusThumb } from "@/components/CampusPhoto";
import { PROGRAMS, UNIVERSITIES } from "@/lib/catalog";
import { PHOTOS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Universiteter og høyskoler | Frem",
  description: "Alle universiteter og høyskoler i Samordna opptak, og utvalgte skoler i USA.",
};

const count = (id: string) => PROGRAMS.filter((p) => p.uni === id).length;
const groups = (["Norge", "USA"] as const).map((c) => ({
  country: c,
  schools: UNIVERSITIES.filter((u) => u.country === c).sort((a, b) => a.name.localeCompare(b.name, "nb")),
}));

export default function UniversitiesPage() {
  return (
    <div className="wrap page">
      <header className="page-head">
        <h1 className="d2">Skolene.</h1>
        <p className="sub">{UNIVERSITIES.length} universiteter og høyskoler i Norge og USA. Sortert A–Å.</p>
      </header>
      {groups.map((g) => (
        <section key={g.country} className="school-group" aria-labelledby={`g-${g.country}`}>
          <h2 className="d3" id={`g-${g.country}`}>{g.country === "Norge" ? "I Norge" : "I USA"}</h2>
          <ul className="study-list">
            {g.schools.map((u) => (
              <li key={u.id}>
                <Link className={`study-row${PHOTOS[u.id] ? " has-thumb" : ""}`} href={`/universitet/${u.id}`}>
                  {PHOTOS[u.id] && <CampusThumb photo={PHOTOS[u.id]} />}
                  <span className="study-main"><b>{u.name}</b><span>{u.city}</span></span>
                  <span className="study-meta"><span>{count(u.id)} studier</span></span>
                  <svg className="ico chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
