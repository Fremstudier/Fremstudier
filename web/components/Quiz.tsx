"use client";

import Link from "next/link";
import posthog from "posthog-js";
import { useEffect, useState } from "react";
import { Advisor, loadRows } from "./Advisor";
import { fitOf, parseGrade, requirements } from "@/lib/data";
import { setGrade, useGrade } from "@/lib/grade";
import { FRESH, setInspire, useInspire, type InspireState } from "@/lib/inspire";
import { match, type Indexed, type Suggestion, type Wish } from "@/lib/match";
import { QUESTIONS, wishesFrom } from "@/lib/questions";
import { GradeFields } from "./GradeFields";
import { StateIcon } from "./StateIcon";

const list = (items: string[]) => (items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} og ${items[items.length - 1]}`);
const chipLabel = (w: Wish) => (w.kind === "avoid" ? `Ikke ${w.label}` : w.label[0].toUpperCase() + w.label.slice(1));

function Row({ g, state, fit }: { g: Suggestion; state: InspireState; fit: ((s: Indexed) => ReturnType<typeof fitOf> | null) }) {
  const many = g.all.length > 1;
  const f = fit(g.first);
  const jobs = g.subject?.jobs.slice(0, 3);
  return (
    <li className="sug">
      <Link className="sug-main" href={many ? `/utforsk?q=${encodeURIComponent(g.name)}` : `/studie/${g.first.id}`}>
        <b>{g.name}</b>
        <span className="muted">{g.first.deg === "Årsstudium" ? "1 år" : `${g.first.deg}, ${g.first.yrs} år`} · {many ? `${g.all.length} steder` : `${g.first.uni}, ${g.first.loc}`}</span>
      </Link>
      {g.subject && <p>{g.subject.hook}</p>}
      {jobs && <p className="small muted">Typiske yrker: {list(jobs.map((j, i) => (i ? j.toLowerCase() : j)))}.</p>}
      {g.why.length > 0 && <p className="small sug-why">Passer med: {list(g.why)}.</p>}
      {f && <span className={`state ${f.state}`}><StateIcon state={f.state} />{f.text}</span>}
      <div className="sug-actions">
        {g.subject && !state.boosts.some((b) => b.key === `more:${g.subject!.key}`) && (
          <button type="button" className="link-btn" onClick={() => setInspire({ boosts: [...state.boosts, { key: `more:${g.subject!.key}`, label: g.name.toLowerCase(), kind: "like", terms: g.subject!.words, weight: 3 }] })}>Mer som dette</button>
        )}
        <button type="button" className="link-btn" onClick={() => {
          const key = g.subject ? `subject:${g.subject.key}` : g.name;
          setInspire({ banned: [...state.banned, { key, label: g.name }] });
        }}>Ikke for meg</button>
      </div>
    </li>
  );
}

export function Quiz({ ai }: { ai: boolean }) {
  const state = useInspire();
  const grades = useGrade();
  const [rows, setRows] = useState<Indexed[] | null>(null);
  const [vocab, setVocab] = useState<string[]>([]);
  const [failed, setFailed] = useState(false);
  const [draft, setDraft] = useState("");
  const { step } = state;

  useEffect(() => {
    let live = true;
    loadRows().then((d) => {
      if (!live) return;
      setRows(d.rows);
      setVocab(d.vocab);
    }).catch(() => setFailed(true));
    return () => { live = false; };
  }, []);

  const go = (n: number) => {
    if (n === QUESTIONS.length + 1) {
      posthog.capture("inspiration_quiz_completed", {
        answered_question_count: Object.values(state.picks).filter((answers) => answers.length > 0).length,
        has_free_text: Boolean(state.chat.length || Object.values(state.others).some((answer) => answer.trim()) || state.more.length),
      });
    }
    setInspire({ step: n });
    window.scrollTo({ top: 0 });
  };
  const total = QUESTIONS.length + 1;

  if (step === -1) return <Advisor ai={ai} onQuestions={() => go(0)} onList={() => go(QUESTIONS.length + 1)} />;

  if (step < QUESTIONS.length) {
    const q = QUESTIONS[step];
    const picked = state.picks[step] ?? [];
    const toggle = (i: number) => setInspire({
      picks: { ...state.picks, [step]: q.one ? (picked[0] === i ? [] : [i]) : picked.includes(i) ? picked.filter((x) => x !== i) : [...picked, i] },
    });
    return (
      <div className="quiz">
        <p className="quiz-step small muted">Spørsmål {step + 1} av {total}</p>
        <div className="quiz-bar" aria-hidden="true"><span style={{ width: `${(step / total) * 100}%` }} /></div>
        <h2 className="d2 quiz-q">{q.q}</h2>
        {q.hint && <p className="muted">{q.hint}</p>}
        <ul className="quiz-options">
          {q.options.map((o, i) => (
            <li key={o.label}><button type="button" aria-pressed={picked.includes(i)} onClick={() => toggle(i)}>{o.label}</button></li>
          ))}
        </ul>
        <div className="field">
          <label htmlFor={`other-${step}`}>{q.other}</label>
          <input className="input" id={`other-${step}`} autoComplete="off" value={state.others[step] ?? ""} onChange={(e) => setInspire({ others: { ...state.others, [step]: e.target.value } })} />
        </div>
        <div className="quiz-actions">
          <button className="btn" type="button" onClick={() => go(step + 1)}>{picked.length || state.others[step]?.trim() ? "Neste" : "Hopp over"}</button>
          <button className="quiz-back" type="button" onClick={() => go(step - 1)}>Tilbake</button>
        </div>
      </div>
    );
  }

  if (step === QUESTIONS.length) {
    return (
      <div className="quiz">
        <p className="quiz-step small muted">Spørsmål {step + 1} av {total}</p>
        <div className="quiz-bar" aria-hidden="true"><span style={{ width: `${(step / total) * 100}%` }} /></div>
        <h2 className="d2 quiz-q">Vil du se hva karakterene rekker til?</h2>
        <p className="muted">Helt frivillig. Du kan la det stå tomt.</p>
        <GradeFields idPrefix="quiz" />
        <div className="quiz-actions">
          <button className="btn" type="button" onClick={() => go(step + 1)}>Vis forslag</button>
          <button className="quiz-back" type="button" onClick={() => go(step - 1)}>Tilbake</button>
        </div>
      </div>
    );
  }

  if (failed) return <p className="muted">Vi fikk ikke hentet studiene. Last siden på nytt, eller <Link href="/utforsk">søk selv</Link>.</p>;
  if (!rows) return <p className="muted" aria-live="polite">Går gjennom alle studiene …</p>;

  const { wishes, unknown } = wishesFrom(state, vocab);
  const grade = parseGrade(grades.raw);
  const fit = (s: Indexed) => (grade ? fitOf(requirements(s, s, grade, grades.hasR1, grades.extra), s.country, s.points) : null);
  const res = match(rows, wishes, state.banned.map((b) => b.key), (s) => !grades.onlyFits || fit(s)?.state !== "unmet");
  const addMore = () => {
    if (!draft.trim()) return;
    setInspire({ more: [...state.more, draft.trim()] });
    setDraft("");
  };

  return (
    <div className="quiz quiz-result" aria-live="polite">
      <h2 className="d2">{res.list.length ? "Dette kan være noe for deg." : "Vi fant ingenting ennå."}</h2>
      <p className="sub">Bare et sted å begynne. Du kjenner deg selv bedre enn noen test gjør.</p>

      {wishes.length > 0 && (
        <>
          <h3 className="sec-h">Dette gikk vi etter</h3>
          <ul className="active-filters" aria-label="Det vi gikk etter">
            {wishes.map((w) => (
              <li key={w.key}><button type="button" onClick={() => setInspire({ dropped: [...state.dropped, w.key] })}>{chipLabel(w)} <span aria-hidden="true">×</span><span className="sr-only">, fjern</span></button></li>
            ))}
          </ul>
        </>
      )}
      {unknown.length > 0 && <p className="small muted">Vi fant ingen studier på {list(unknown.map((u) => `«${u}»`))}. Prøv å si det på en annen måte under.</p>}
      {res.relaxed.length > 0 && <p className="small muted">For få treff med {list(res.relaxed)}, så vi tok med flere.</p>}

      <div className="field">
        <label htmlFor="more">Bommet vi? Si mer, eller skriv hva du ikke vil</label>
        <div className="quiz-more">
          <input className="input" id="more" autoComplete="off" value={draft} placeholder="For eksempel: ikke lærer, mer med dyr" onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") addMore(); }} />
          <button className="btn alt" type="button" onClick={addMore}>Legg til</button>
        </div>
      </div>

      {grade && <label className="check"><input type="checkbox" checked={grades.onlyFits} onChange={(e) => setGrade({ onlyFits: e.target.checked })} />Vis bare studier der karakterene holder</label>}

      {res.list.length > 0 ? (
        <ol className="sug-list">{res.list.map((g) => <Row key={g.name} g={g} state={state} fit={fit} />)}</ol>
      ) : (
        <div className="empty">
          <p className="muted">Skriv noe du liker i feltet over, for eksempel en hobby eller et fag. Du kan også <Link href="/utforsk">se alle temaene</Link> eller ta det med <Link href="/radgiver">rådgiveren din</Link>.</p>
        </div>
      )}

      {res.surprise.length > 0 && (
        <>
          <h3 className="d3 sug-head">Kanskje du ikke har tenkt på disse</h3>
          <ol className="sug-list">{res.surprise.map((g) => <Row key={g.name} g={g} state={state} fit={fit} />)}</ol>
        </>
      )}

      {state.quick && res.list.length > 0 && (
        <div className="quiz-ask">
          <h3 className="d3">Lurer du på noe om forslagene?</h3>
          <button className="btn" type="button" onClick={() => {
            const names = res.list.slice(0, 5).map((g) => g.name);
            setInspire({ chat: state.chat.length ? state.chat : [{ from: "frem", say: [`Testen foreslo ${list(names)}. Hva lurer du på?`] }] });
            go(-1);
          }}>Spør Frem</button>
        </div>
      )}

      {state.banned.length > 0 && (
        <p className="small muted">Skjult: {list(state.banned.map((b) => b.label))}. <button type="button" className="link-btn" onClick={() => setInspire({ banned: [] })}>Vis igjen</button></p>
      )}

      <div className="quiz-actions">
        {state.chat.length > 0
          ? <button className="btn alt" type="button" onClick={() => go(-1)}>Tilbake til samtalen</button>
          : state.quick
            // A full load, because the start page is switched on before the first paint.
            // eslint-disable-next-line @next/next/no-location-assign-relative-destination
            ? <button className="btn alt" type="button" onClick={() => window.location.assign("/?start")}>Ta testen på nytt</button>
            : <button className="btn alt" type="button" onClick={() => go(0)}>Endre svarene</button>}
        <button className="btn alt" type="button" onClick={() => { setInspire(FRESH); window.scrollTo({ top: 0 }); }}>Begynn på nytt</button>
      </div>
    </div>
  );
}
