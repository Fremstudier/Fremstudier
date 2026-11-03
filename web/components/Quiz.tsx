"use client";

import Link from "next/link";
import { useState } from "react";
import { FIELDS, PROGRAMS, uniById } from "@/lib/data";
import { Disclosure } from "./Disclosure";

type Field = (typeof FIELDS)[number];
type Option = { label: string; fields: Field[] };

// Four light questions, one at a time. Answers only ever point at subject
// areas to look at; nothing is stored and nothing is a recommendation to apply.
const QUESTIONS: { q: string; options: Option[] }[] = [
  {
    q: "Hva gjør du helst en fridag?",
    options: [
      { label: "Bygger, fikser eller koder noe", fields: ["Ingeniørfag", "Teknologi og data"] },
      { label: "Er ute i naturen", fields: ["Naturvitenskap", "Idrett og trening"] },
      { label: "Er med venner og snakker om alt", fields: ["Samfunn og psykologi", "Helse"] },
      { label: "Lager noe: musikk, tekst, bilder", fields: ["Kunst, språk og media"] },
    ],
  },
  {
    q: "Hvilket fag på skolen liker du best?",
    options: [
      { label: "Matte eller fysikk", fields: ["Ingeniørfag", "Teknologi og data"] },
      { label: "Biologi eller kjemi", fields: ["Naturvitenskap", "Helse"] },
      { label: "Samfunnsfag eller økonomi", fields: ["Økonomi og ledelse", "Samfunn og psykologi"] },
      { label: "Norsk, engelsk eller kunst", fields: ["Kunst, språk og media"] },
      { label: "Kroppsøving", fields: ["Idrett og trening"] },
    ],
  },
  {
    q: "Hva vil du at jobben din skal gjøre?",
    options: [
      { label: "Hjelpe mennesker", fields: ["Helse", "Samfunn og psykologi"] },
      { label: "Løse vanskelige problemer", fields: ["Ingeniørfag", "Teknologi og data"] },
      { label: "Skape noe folk ser og hører", fields: ["Kunst, språk og media"] },
      { label: "Lede og bygge noe eget", fields: ["Økonomi og ledelse"] },
      { label: "Ta vare på naturen", fields: ["Naturvitenskap"] },
    ],
  },
  {
    q: "Hvor ser du deg selv jobbe?",
    options: [
      { label: "Ute, i bevegelse", fields: ["Idrett og trening", "Naturvitenskap"] },
      { label: "På sykehus eller skole", fields: ["Helse", "Samfunn og psykologi"] },
      { label: "Ved en skjerm, med et team", fields: ["Teknologi og data", "Økonomi og ledelse"] },
      { label: "I et studio eller på en scene", fields: ["Kunst, språk og media"] },
      { label: "I et verksted eller en lab", fields: ["Ingeniørfag", "Naturvitenskap"] },
    ],
  },
];

export function Quiz() {
  const [answers, setAnswers] = useState<number[]>([]);
  const step = answers.length;
  const done = step === QUESTIONS.length;

  const choose = (i: number) => setAnswers([...answers, i]);
  const back = () => setAnswers(answers.slice(0, -1));

  if (!done) {
    const { q, options } = QUESTIONS[step];
    return (
      <div className="quiz">
        <p className="quiz-step small muted">Spørsmål {step + 1} av {QUESTIONS.length}</p>
        <h2 className="d2 quiz-q">{q}</h2>
        <ul className="quiz-options">
          {options.map((o, i) => (
            <li key={o.label}>
              <button type="button" onClick={() => choose(i)}>{o.label}</button>
            </li>
          ))}
        </ul>
        {step > 0 && <button className="quiz-back" type="button" onClick={back}>Tilbake</button>}
      </div>
    );
  }

  // Tally: two points to every field an answer names; ties keep the list order.
  const score = new Map<Field, number>(FIELDS.map((f) => [f, 0]));
  answers.forEach((a, qi) => QUESTIONS[qi].options[a].fields.forEach((f) => score.set(f, (score.get(f) ?? 0) + 2)));
  const top = [...score.entries()].filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([f]) => f);

  return (
    <div className="quiz quiz-result" aria-live="polite">
      <h2 className="d2">Se nærmere på {top.join(" og ").toLowerCase()}.</h2>
      <p className="sub">Bare et sted å begynne. Ingen test kjenner deg bedre enn du gjør selv.</p>
      <div className="disc-list">
        {top.map((f) => {
          const studies = PROGRAMS.filter((p) => p.field === f).sort((a, b) => a.name.localeCompare(b.name, "nb"));
          const careers = [...new Set(studies.flatMap((p) => p.careers))].slice(0, 6);
          return (
            <Disclosure key={f} title={f} hint={studies.length ? `${studies.length} studier · for eksempel ${careers.slice(0, 2).join(" og ").toLowerCase()}` : "Ingen studier i piloten ennå"}>
              {studies.length ? (
                <p className="muted">Du kan bli for eksempel {careers.join(", ").toLowerCase()}.</p>
              ) : (
                <p className="muted">Vi har ikke lagt inn studier innen {f.toLowerCase()} ennå. De kommer når piloten utvides.</p>
              )}
              <ul className="study-list">
                {studies.map((p) => {
                  const u = uniById(p.uni);
                  return (
                    <li key={p.id}>
                      <Link className="study-row" href={`/studie/${p.id}`}>
                        <span className="study-main"><b>{p.name}</b><span>{u.name}, {u.country}</span></span>
                        <svg className="ico chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </Disclosure>
          );
        })}
      </div>
      <div className="quiz-actions">
        <Link className="btn" href="/utforsk">Se alle studier</Link>
        <button className="btn alt" type="button" onClick={() => setAnswers([])}>Ta testen på nytt</button>
      </div>
    </div>
  );
}
