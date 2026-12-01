"use client";

import { useRouter } from "next/navigation";
import { useId, useMemo, useState } from "react";
import { near } from "@/lib/match";
import type { Suggestion } from "@/lib/suggest";

const MAX = 6;
const ORDER = { Yrke: 0, Utdanning: 1, Skole: 2 };

// Lower is better: the start of the name beats the start of a later word, which beats another name for it.
function score(s: Suggestion, q: string) {
  const title = s.title.toLowerCase();
  if (title.startsWith(q)) return 0;
  if (title.split(/[\s-]+/).some((w) => w.startsWith(q))) return 1;
  if (s.words.some((w) => w.startsWith(q))) return 2;
  if (q.length >= 3 && title.includes(q)) return 3;
  // A small typo, like "sykeplier" or "psykolgi", still finds the word.
  if (q.length >= 5 && [...title.split(/[\s,-]+/), ...s.words].some((w) => near(q, w) || (w.length > q.length && near(q, w.slice(0, q.length))))) return 4;
  return -1;
}

function suggest(all: Suggestion[], raw: string) {
  const q = raw.trim().toLowerCase();
  if (q.length < 2) return [];
  return all
    .map((s) => ({ s, n: score(s, q) }))
    .filter((x) => x.n >= 0)
    .sort((a, b) => a.n - b.n || ORDER[a.s.kind] - ORDER[b.s.kind] || a.s.title.length - b.s.title.length)
    .slice(0, MAX)
    .map((x) => x.s);
}

// The search field with suggestions while you type. Enter without picking one searches as before.
export function SearchBox({ id, suggestions, placeholder }: { id: string; suggestions: Suggestion[]; placeholder: string }) {
  const router = useRouter();
  const listId = useId();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const hits = useMemo(() => suggest(suggestions, q), [suggestions, q]);
  const shown = open && hits.length > 0;

  const go = (s: Suggestion) => { setOpen(false); router.push(s.href); };

  return (
    <div className="suggest">
      <input
        className="search-input" id={id} name="q" placeholder={placeholder} autoComplete="off"
        role="combobox" aria-expanded={shown} aria-controls={listId} aria-autocomplete="list"
        aria-activedescendant={shown && active >= 0 ? `${listId}-${active}` : undefined}
        value={q}
        onChange={(e) => { setQ(e.target.value); setOpen(true); setActive(-1); }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={(e) => {
          if (!shown) return;
          if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => (a + 1) % hits.length); }
          else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => (a <= 0 ? hits.length - 1 : a - 1)); }
          else if (e.key === "Escape") setOpen(false);
          else if (e.key === "Enter" && active >= 0) { e.preventDefault(); go(hits[active]); }
        }}
      />
      {shown && (
        <ul className="suggest-list" id={listId} role="listbox" aria-label="Forslag">
          {hits.map((s, i) => (
            <li
              key={s.href} id={`${listId}-${i}`} role="option" aria-selected={i === active}
              onMouseDown={(e) => e.preventDefault()} onMouseEnter={() => setActive(i)} onClick={() => go(s)}
            >
              <span>{s.title}</span>
              <span className="suggest-kind">{s.kind}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
