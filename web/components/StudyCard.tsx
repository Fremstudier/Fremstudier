import Image from "next/image";
import Link from "next/link";
import type { EduCat, StudyItem } from "@/lib/catalog";
import { PHOTOS, fmtGrade, type ReqState } from "@/lib/data";
import { Mini, SECTION_MINI } from "./Spots";
import { StateIcon } from "./StateIcon";

// What tells apart studies with the same name at the same place.
const formOf = (s: StudyItem) => [s.online && "nettbasert", s.blended && !s.online && "samlinger", s.partTime && "deltid", s.start === 1 && "start i januar"].filter(Boolean) as string[];

const JOBS_SHOWN = 3;

// The cut-off in words: a number, everyone got in, or no number to show.
function cutoff(s: StudyItem) {
  if (s.points) return { value: fmtGrade(s.points), unit: "poeng" };
  if (s.points === 0) return { value: "Alle kom inn", unit: "" };
  return { value: s.country === "Norge" ? "Ingen grense" : "Søk hos skolen", unit: "" };
}

// One study in a result list, built so a few side by side are easy to compare:
// the place, the name, the cut-off, the length and where it can lead, in the same spot on every card.
export function StudyCard({ s, cat, fit, sort }: {
  s: StudyItem;
  cat?: EduCat;
  fit: { state: ReqState; text: string } | null;
  sort: string;
}) {
  const href = `/studie/${s.id}`;
  const photo = PHOTOS[s.uni];
  const mini = cat && SECTION_MINI[cat.section];
  const pts = cutoff(s);
  const jobs = cat?.jobs ?? [];
  const form = formOf(s);
  return (
    <li className="study-card">
      <Link className={`sc-media${photo ? " has-photo" : ""}`} href={href} tabIndex={-1} aria-hidden="true">
        {photo ? (
          <Image src={photo.src} width={photo.width} height={photo.height} alt="" sizes="(max-width: 700px) 100vw, 380px" />
        ) : mini ? (
          <Mini name={mini} />
        ) : null}
        <span className="sc-place">{s.loc}</span>
      </Link>
      <div className="sc-body">
        <p className="sc-school">{s.uniName}</p>
        <h3 className="sc-title"><Link href={href}>{s.name}</Link></h3>
        {form.length > 0 && <p className="sc-form">{form.join(" · ")}</p>}
        <dl className="sc-facts">
          <div>
            <dt>Poenggrense 2026</dt>
            <dd className={s.points ? "num" : "word"}>{pts.value}{pts.unit && <span> {pts.unit}</span>}</dd>
          </div>
          <div>
            <dt>Lengde</dt>
            <dd className="num">{String(s.yrs).replace(".", ",")} år<span> {s.deg === "Årsstudium" ? "årsstudium" : s.deg.toLowerCase()}</span></dd>
          </div>
          {sort === "fullfort" && s.done !== undefined && (
            <div><dt>Fullfører i tide</dt><dd className="num">{s.done} %</dd></div>
          )}
          {sort === "sokt" && s.firstPer ? (
            <div><dt>Førstevalg per plass</dt><dd className="num">{fmtGrade(s.firstPer)}</dd></div>
          ) : null}
        </dl>
        {jobs.length > 0 && (
          <div className="sc-jobs">
            <p className="sc-label">Kan føre til</p>
            <ul>
              {jobs.slice(0, JOBS_SHOWN).map((j) => <li key={j.slug}><Link href={`/yrke/${j.slug}`}>{j.title.charAt(0).toUpperCase() + j.title.slice(1)}</Link></li>)}
              {jobs.length > JOBS_SHOWN && <li className="sc-more">+{jobs.length - JOBS_SHOWN}</li>}
            </ul>
          </div>
        )}
        <div className="sc-foot">
          {fit ? <span className={`state ${fit.state}`}><StateIcon state={fit.state} />{fit.text}</span> : <span />}
          <Link className="btn sc-btn" href={href} aria-label={`Mer om ${s.name}, ${s.uniName}`}>
            Mer info
            <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
          </Link>
        </div>
      </div>
    </li>
  );
}
