import { WEEK_MIDDLE, WEEK_SOURCE, WEEK_YEAR, type Week } from "@/lib/barometer";

const one = (n: number) => n.toLocaleString("nb-NO", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const hours = (n: number) => `${Math.round(n)} t`;

const SAYS: [keyof Week, string][] = [
  ["overall", "Fornøyd med studiet, alt i alt"],
  ["social", "Det sosiale miljøet"],
  ["teaching", "Undervisningen"],
  ["feedback", "Tilbakemelding og veiledning"],
  ["work", "Kontakt med arbeidslivet"],
];

// One week, split the way the students split it, and what they think of the study.
export function StudyWeek({ week }: { week: Week }) {
  const study = week.class + week.self;
  const total = study + (week.job ?? 0);
  const parts = [
    { key: "class", label: "Undervisning, veiledning og praksis", h: week.class },
    { key: "self", label: "Lesing og oppgaver på egen hånd", h: week.self },
    ...(week.job ? [{ key: "job", label: "Jobb ved siden av", h: week.job }] : []),
  ];
  const middle = (WEEK_MIDDLE.class ?? 0) + (WEEK_MIDDLE.self ?? 0);
  return (
    <>
      <h3 className="sec-h">En vanlig uke</h3>
      <div className="week-bar" role="img" aria-label={parts.map((p) => `${p.label}: ${Math.round(p.h)} timer`).join(", ")}>
        {parts.map((p) => <span key={p.key} data-part={p.key} style={{ flexGrow: p.h }} />)}
      </div>
      <ul className="week-key">
        {parts.map((p) => <li key={p.key} data-part={p.key}><b>{hours(p.h)}</b> {p.label.toLowerCase()}</li>)}
      </ul>
      <p className="muted">
        Til sammen rundt {Math.round(study)} timer i uka på selve studiet{week.job ? `, og ${Math.round(total)} med jobben` : ""}.
        For alle studier er det rundt {Math.round(middle)} timer.
        {week.placement ? ` ${Math.round(week.placement)} % av studiet er praksis ute i arbeidslivet.` : ""}
      </p>

      <h3 className="sec-h">Hva studentene sier</h3>
      <dl className="week-says">
        {SAYS.flatMap(([k, label]) => {
          const v = week[k] as number | null;
          if (v === null) return [];
          const m = WEEK_MIDDLE[k];
          return [(
            <div key={k}>
              <dt>{label}</dt>
              <dd>
                <span className="week-meter" aria-hidden="true"><span style={{ width: `${((v - 1) / 4) * 100}%` }} />{m !== null && <i style={{ left: `${((m - 1) / 4) * 100}%` }} />}</span>
                <b>{one(v)}</b> av 5{m !== null ? <span className="muted"> · snitt {one(m)}</span> : null}
              </dd>
            </div>
          )];
        })}
      </dl>
      <p className="small muted">
        {week.n} studenter i 2. eller 5. studieår svarte høsten {WEEK_YEAR}{week.merged ? ", sammen med svarene fra året før, fordi få svarte" : ""}. Timene er studentenes egne anslag.
        Kilde: <a href={WEEK_SOURCE.url} target="_blank" rel="noopener">Direktoratet for høyere utdanning og kompetanse (2026), Studiebarometeret {WEEK_YEAR}, programdata</a>.
      </p>
    </>
  );
}
