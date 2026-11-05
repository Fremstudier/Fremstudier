import type { Metadata } from "next";
import Link from "next/link";
import { CampusThumb } from "@/components/CampusPhoto";
import { PROGRAMS, UNIVERSITIES } from "@/lib/catalog";
import { PHOTOS } from "@/lib/data";
import { Spot } from "@/components/Spots";

export const metadata: Metadata = {
  title: "Universiteter og høyskoler | Frem",
  description: "Alle universiteter og høyskoler i Samordna opptak, og utvalgte skoler i USA.",
};

const count = (id: string) => PROGRAMS.filter((p) => p.uni === id).length;
const az = (a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name, "nb");
const groups = [
  { title: "Universiteter og høyskoler", schools: UNIVERSITIES.filter((u) => u.country === "Norge" && !u.kind).sort(az) },
  { title: "Fagskoler", schools: UNIVERSITIES.filter((u) => u.kind === "fagskole").sort(az) },
  { title: "I USA", schools: UNIVERSITIES.filter((u) => u.country === "USA").sort(az) },
];

export default function UniversitiesPage() {
  return (
    <div className="wrap page">
      <header className="page-head">
        <h1 className="d2">Skolene.</h1>
        <p className="sub">{UNIVERSITIES.length} skoler i Norge og USA, sortert A–Å. Se også <Link href="/andre-veier">folkehøgskoler og skoler utenfor Samordna</Link>.</p>
        <Spot name="campus" />
      </header>
      {groups.map((g) => (
        <section key={g.title} className="school-group" aria-labelledby={`g-${g.title}`}>
          <h2 className="d3" id={`g-${g.title}`}>{g.title}</h2>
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
