// The conversation on "Usikker?". Not a language model: it reads what someone writes with
// the same word lists as the search, looks things up in Frem's own catalogue, and asks one
// question at a time. It runs in the browser, costs nothing, and sends nothing anywhere.
// It never guesses a number: every figure comes from the catalogue, or it says it does not know.
import { totalYears, type Career } from "./careers";
import { fitOf, fmtGrade, LANEKASSEN, parseGrade, pointsFrom, requirements, SCHOOL_ALIASES, type ReqState } from "./data";
import type { GradeState } from "./grade";
import { GUIDE, YEAR_WHEEL } from "./guide";
import type { InspireState } from "./inspire";
import { leads, match, near, placeWish, readText, ruleWish, STOP, wishesOf, type Indexed, type Suggestion, type Wish } from "./match";
import { readAll, wishesFrom } from "./questions";

export type Pick = { key: string; name: string; href: string; meta: string; hook?: string; why?: string; fit?: { state: ReqState; text: string } };
export type Link = { href: string; label: string };
export type Chip = { label: string; wishes?: Wish[]; ban?: { key: string; label: string }[]; say?: string; open?: "list" };
export type Msg =
  | { from: "you"; text: string }
  | { from: "frem"; say: string[]; rows?: [string, string][]; picks?: Pick[]; links?: Link[]; ask?: string; chips?: Chip[]; urgent?: boolean };
type Answer = Extract<Msg, { from: "frem" }>;

export type Ctx = { state: InspireState; rows: Indexed[]; vocab: string[]; grades: GradeState };
export type Reply = { state: InspireState; grades?: Partial<GradeState> };

const list = (x: string[]) => (x.length < 2 ? x.join("") : `${x.slice(0, -1).join(", ")} og ${x[x.length - 1]}`);
const lower = (s: string) => (/^[A-ZÆØÅ]{2}/.test(s) ? s : s[0].toLowerCase() + s.slice(1));
const upper = (s: string) => s[0].toUpperCase() + s.slice(1);
const wordsIn = (s: string) => s.toLowerCase().split(/[^a-zæøå0-9-]+/).filter(Boolean);
const like = (label: string, ...ids: string[]): Chip => ({ label, wishes: wishesOf(ids, "like", 2) });

export const OPENING: Answer = {
  from: "frem",
  say: ["Hei! Hva liker du, eller hva lurer du på?"],
  chips: [
    like("Å hjelpe folk", "omsorg", "helse"), like("Data og spill", "kode", "spill"), like("Å skape noe", "kreativ"), like("Trening", "sport"),
    like("Natur og dyr", "natur", "dyr"), like("Penger og business", "penger", "bedrift"), { label: "Jeg vet ikke", say: "Jeg vet ikke" },
  ],
};

/* ---------- reading ---------- */

/** "4,8 i snitt", "snitt på 4.8", "har 52 poeng". Anything unclear is left alone. */
export function gradesIn(text: string): Partial<GradeState> | null {
  const t = text.toLowerCase();
  const m = t.match(/(?:snitt|karakter\w*)\D{0,14}?([1-6][.,]\d{1,2}|[1-6])(?![\d.,]*\s*år)\b/) ?? t.match(/\b([1-6][.,]\d{1,2})\b(?!\s*(?:år|km|mill))/) ?? t.match(/\b([2-7]\d(?:[.,]\d{1,2})?)\s*(?:skole)?poeng/);
  const out: Partial<GradeState> = {};
  if (m && parseGrade(m[1])) out.raw = m[1].replace(".", ",");
  if (/\b(r1|r2|s2)\b/.test(t) && !/(ikke|uten|mangler)\s+(har\s+)?(matte\s+|matematikk\s+)?(r1|r2|s1|s2)/.test(t) && !/\?/.test(t)) out.hasR1 = true;
  return Object.keys(out).length ? out : null;
}

const ACUTE = /selvmord|ta livet (av meg|mitt)|(vil|ønsker å|lyst til å) dø(?![a-zæøå])|(vil|orker) ikke (å )?leve|skade meg selv|selvskad|kutte meg|slutte å leve/;
const HEAVY = /deprimert|\bangst|panikk|orker ikke mer\s*([.!,]|$)|(føler|er) (meg )?(helt |så |veldig )*(ensom|håpløs|verdiløs)|gråter|(så|veldig|helt) stressa?|mobb/;
/** Someone who needs a person and not a chat. These messages never leave the browser. */
export const needsHuman = (text: string) => ACUTE.test(text.toLowerCase()) || HEAVY.test(text.toLowerCase());
const ASKS = /\?|^\s*(hva|hvor|hvordan|hvilke\w*|hvem|hvorfor|når|kan jeg|må jeg|kommer jeg|trenger jeg|er det|finnes|får jeg|kan man|må man)\b/;

/** The study or job a question is about: "psykologi i oslo", "siving på ntnu". */
function subjectIn(text: string, { rows, vocab }: Ctx): { studies: Indexed[]; career?: Career; name: string; elsewhere?: boolean } | null {
  const r = readAll(text, vocab, 1);
  const words = wordsIn(text.replace(/nord[ -]?norge/gi, " ")).filter((w) => !STOP.has(w) && !TOPIC.has(w));
  if (words.some((w) => /^juss?(en)?$/.test(w))) words.push("jus", "juss", "rettsvitenskap");
  const places = r.wishes.filter((w) => w.kind === "place").flatMap((w) => w.places ?? []).map((p) => p.toLowerCase());
  const schools = [...new Set(rows.map((x) => x.uni))].filter((u) => {
    const own = [...wordsIn(u), initials(u)];
    return words.some((w) => w.length >= 2 && (own[own.length - 1] === w || (w.length >= 4 && own.includes(w) && !COMMON.has(w)) || alias(u, w)));
  });
  const narrow = (all: Indexed[]) => {
    const here = all.filter((s) => (!places.length || places.some((p) => s.where.includes(p))) && (!schools.length || schools.includes(s.uni)));
    return here.length ? { studies: here } : { studies: all, elsewhere: true };
  };
  const lead = r.wishes.find((w) => w.leads);
  if (lead) {
    const m = rows.filter((s) => leads(lead.leads!, s));
    if (m.length) return { ...narrow(m), career: r.jobs.find((c) => c.title === lead.label), name: lead.label };
  }
  if (r.jobs[0] && !r.jobs[0].study) return { studies: [], career: r.jobs[0], name: r.jobs[0].title };
  // The study whose whole name is in the question; the longest such name wins.
  const has = (w: string) => words.some((x) => x === w || (w.length >= 5 && near(x, w)));
  const names = [...new Set(rows.map((s) => s.name))]
    .map((n) => ({ n, w: wordsIn(n).filter((x) => x !== "og" && x !== "i") }))
    .filter((x) => x.w.length && x.w.every(has)).sort((a, b) => b.w.length - a.w.length);
  if (!names.length) return null;
  // "Jus" is called Rettsvitenskap at the big universities, and both count.
  const top = names.filter((x) => x.w.length === names[0].w.length || (words.includes("rettsvitenskap") && x.w.every((w) => /^(juss?|rettsvitenskap)$/.test(w)))).map((x) => x.n);
  return { ...narrow(rows.filter((s) => top.includes(s.name))), name: top[0] };
}

const COMMON = new Set(["høgskolen", "høyskolen", "høgskulen", "universitetet", "høgskole", "høyskole", "universitet", "norges", "norge", "fagskolen", "fagskole", "norsk"]);
const TOPIC = new Set("poenggrense poenggrensen poenggrensa grensen grensa snitt snittet karakterer krever krav lang lenge lønn tjener opptakskrav koster fag trenger".split(" "));
const initials = (u: string) => wordsIn(u).filter((w) => !["og", "på", "for"].includes(w)).map((w) => w[0]).join("");
const alias = (u: string, w: string) => {
  const short: Record<string, string> = { ntnu: "norges teknisk", uio: "universitetet i oslo", uib: "universitetet i bergen", uit: "uit", uis: "universitetet i stavanger", uia: "universitetet i agder", nord: "nord universitet", hvl: "vestlandet", oslomet: "oslomet", bi: "handelshøyskolen bi", nhh: "norges handelshøyskole", nmbu: "miljø- og biovitenskap", usn: "sørøst", inn: "innlandet" };
  const l = u.toLowerCase();
  if (l === w) return true;
  const hit = short[w] ?? Object.entries(SCHOOL_ALIASES).filter(([, a]) => a.includes(w) && w.length > 5).map(([k]) => short[k])[0];
  return !!hit && l.includes(hit);
};

/* ---------- answers to questions ---------- */

const entry = (slug: string) => GUIDE.flatMap((s) => s.entries).find((e) => e.slug === slug)!;
const wheel = (day: string) => YEAR_WHEEL.find(([d]) => d === day)?.[1];
const kr = (n: number) => `${n.toLocaleString("nb-NO")} kr`;

const FACTS: { on: RegExp; say: () => string[]; rows?: () => [string, string][]; link: Link }[] = [
  { on: /realfagspoeng|språkpoeng|ekstrapoeng/, say: () => [entry("realfagspoeng").text], link: { href: "/forklart#realfagspoeng", label: "Mer om poeng" } },
  { on: /alderspoeng/, say: () => [entry("alderspoeng").text], link: { href: "/forklart#alderspoeng", label: "Mer om poeng" } },
  { on: /tilleggspoeng|folkehøy?gskole/, say: () => [entry("tilleggspoeng").text], link: { href: "/andre-veier", label: "Folkehøgskole og andre veier" } },
  { on: /førstegangs|kvote/, say: () => [`Førstegangsvitnemål: ${lower(entry("forstegangsvitnemal").text)}`, `Ordinær kvote: ${lower(entry("ordinaer-kvote").text)}`], link: { href: "/forklart#kvoter", label: "Mer om kvoter" } },
  { on: /studiekompetanse/, say: () => [entry("gsk").text], link: { href: "/forklart#krav", label: "Mer om opptakskrav" } },
  { on: /23.?5/, say: () => [entry("23-5").text], link: { href: "/forklart#23-5", label: "Mer om 23/5-regelen" } },
  { on: /frist|når (må|skal|kan) (jeg|man|vi) søke|søke seg inn/, say: () => ["De viktigste datoene:"], rows: () => ["1. mars", "15. april", "1. juli", "20. juli"].map((d): [string, string] => [d, wheel(d) ?? ""]), link: { href: "/forklart#soknad", label: "Mer om søknaden" } },
  { on: /lånekassen|stipend|studielån|støtte/, say: () => [`Basislånet er ${kr(LANEKASSEN.basicLoan)} i studieåret ${LANEKASSEN.year}. Opptil ${LANEKASSEN.maxGrantShare * 100} prosent av det kan bli stipend når du består fagene og fullfører graden.`, "Du ser en kalkulator på hver studieside."], link: { href: LANEKASSEN.sources.basicLoan, label: "Kilde: Lånekassen" } },
  { on: /(ta opp|forbedre|ta på nytt).*(fag|karakter)|privatist/, say: () => ["Du kan forbedre karakterer og ta opp fag som privatist.", entry("forstegangsvitnemal").text], link: { href: "/forklart#kvoter", label: "Mer om kvotene" } },
  { on: /hva er (en )?årsstudi/, say: () => [entry("arsstudium").text], link: { href: "/forklart#studier", label: "Mer om grader" } },
  { on: /hva er (en )?(bachelor|master)|forskjell.*(bachelor|master)/, say: () => [`Bachelor: ${lower(entry("bachelor").text)}`, `Master: ${lower(entry("master").text)}`], link: { href: "/forklart#studier", label: "Mer om grader" } },
  { on: /hva er (en )?fagskole/, say: () => ["Korte, praktiske utdanninger rettet mot en jobb. Mange bygger på et fagbrev, så sjekk kravene på hver studieside."], link: { href: "/andre-veier#fagskole", label: "Mer om fagskole" } },
  { on: /hva er (en )?poenggrense|hvordan (settes|bestemmes) (poeng)?grens/, say: () => [entry("poenggrense").text], link: { href: "/forklart#poenggrense", label: "Mer om poenggrenser" } },
  { on: /karakterpoeng|regne[sr]? .*(poeng|snitt)|hvordan .*poeng/, say: () => [entry("karakterpoeng").text, entry("skolepoeng").text], link: { href: "/forklart#poeng", label: "Mer om poeng" } },
];

const limit = (s: Indexed) => (s.points === undefined ? "Ikke oppgitt" : s.points === 0 ? "Alle kom inn" : fmtGrade(s.points));
const place = (s: Indexed) => (s.uni.includes(s.loc) ? s.uni : `${s.uni}, ${s.loc}`);

function answer(text: string, ctx: Ctx, grades: GradeState): Answer | null {
  const t = text.toLowerCase();
  if (/(er du|snakker jeg med|er dette) .*(\bai\b|\bki\b|robot|chatgpt|menneske|ekte)|hvem er du/.test(t)) {
    return { from: "frem", say: ["Nei, jeg er verken en KI eller et menneske. Jeg er et program som leter i studiene på Frem etter ordene du skriver, så jeg kan misforstå.", "Vil du snakke med en ekte veileder, er det gratis."], links: [{ href: "/hjelp", label: "Snakk med en veileder" }] };
  }
  if (!ASKS.test(t)) return null;

  // "Kommer jeg inn?" and "hva er poenggrensen?" point back at what we last talked about.
  const back = ctx.state.topic && /kommer jeg inn|poenggrensen|poenggrensa|hvor (lenge|lang)|tjen|lønn|hvor kan|hvilke (krav|skoler|steder|byer)|r1/.test(t);
  const about = subjectIn(text, ctx) ?? (back ? subjectIn(`${text} ${ctx.state.topic}`, ctx) : null);
  if (about) {
    const r = answerAbout(t, about, grades);
    if (about.elsewhere) r.say.unshift("Jeg fant det ikke akkurat der, så her er de andre stedene.");
    return r;
  }
  if (/kommer jeg inn/.test(t)) return { from: "frem", say: ["Det kan jeg sjekke. Skriv hvilket studie og snittet ditt, for eksempel «kommer jeg inn på sykepleie med 4,2»."] };
  const f = FACTS.find((x) => x.on.test(t));
  return f ? { from: "frem", say: f.say(), rows: f.rows?.(), links: [f.link] } : null;
}

function answerAbout(t: string, about: NonNullable<ReturnType<typeof subjectIn>>, grades: GradeState): Answer {
    const { studies, career, name } = about;
    const oneName = studies.every((s) => s.name === studies[0].name);
    const at = (s: Indexed) => (oneName ? place(s) : `${s.name}, ${place(s)}`);
    const no = studies.filter((s) => s.country === "Norge");
    const links: Link[] = [];
    if (career) links.push({ href: `/yrke/${career.slug}`, label: `Veien til ${career.title}` });
    if (studies.length === 1) links.push({ href: `/studie/${studies[0].id}`, label: `Se ${studies[0].name}` });
    else if (studies.length) links.push({ href: `/utforsk?q=${encodeURIComponent(oneName || !career ? studies[0].name : career.title)}`, label: "Se dem i Utforsk" });
    const title = career ? `Vil du bli ${career.title}` : name;

    if (/kommer jeg inn|kan jeg komme inn|rekker|holder (det|snittet|karakterene)|nok (poeng|snitt)|god(e)? nok/.test(t)) {
      const g = parseGrade(grades.raw);
      if (!g) return { from: "frem", say: [`Det kan jeg sjekke. Hvilket snitt har du? Skriv for eksempel «kommer jeg inn på ${lower(studies[0]?.name ?? name)} med 4,8».`], links };
      const have = pointsFrom(g, grades.extra);
      const known = no.filter((s) => s.points !== undefined).sort((a, b) => a.points! - b.points!);
      if (!known.length) return { from: "frem", say: ["Vi har ingen poenggrense på dette studiet, så det kan jeg ikke svare på."], links };
      const ok = known.filter((s) => s.points! <= have);
      const math = known.some((s) => s.math) && !grades.hasR1;
      return {
        from: "frem",
        say: [
          ok.length === known.length ? `Med ${fmtGrade(have)} poeng var du over grensen ${known.length === 1 ? "i 2026" : `på alle ${known.length} studiene i 2026`}.`
            : ok.length ? `Med ${fmtGrade(have)} poeng var du over grensen på ${ok.length} av ${known.length} studier i 2026.`
              : `Med ${fmtGrade(have)} poeng var du under grensen i 2026. Den laveste var ${fmtGrade(known[0].points!)}.`,
          `${math ? "Noen av dem krever Matematikk R1 eller S1 og S2. " : ""}Grensene endrer seg hvert år, så dette er en pekepinn og ikke et svar på om du får plass.`,
        ],
        rows: known.slice(0, 5).map((s) => [at(s), limit(s)]), links,
      };
    }
    if (/poenggrens|grens[ea]|snitt|poeng|karakter|vanskelig/.test(t) && no.length) {
      const known = no.filter((s) => s.points !== undefined).sort((a, b) => b.points! - a.points!);
      if (!known.length) return { from: "frem", say: [`Vi har ingen poenggrense på ${lower(studies[0].name)}. Noen studier tar opp på prøver eller egne krav, så se på studiesiden.`], links };
      return { from: "frem", say: [`Poenggrensene for ${lower(known[0].name)} i 2026, i kvoten for førstegangsvitnemål${known.length > 6 ? `. De seks høyeste av ${known.length}` : ""}:`], rows: known.slice(0, 6).map((s) => [at(s), limit(s)]), links };
    }
    if (/hvor (lenge|lang|mange år)|antall år/.test(t)) {
      if (career && career.steps.length) {
        const y = totalYears(career);
        return { from: "frem", say: [`${title}, tar det omtrent ${fmtGrade(y)} år.`], rows: career.steps.map((s) => [s.title, s.years ? `${fmtGrade(s.years)} år` : "Kommer i tillegg"]), links };
      }
      const yrs = [...new Set(studies.map((s) => s.yrs))].sort((a, b) => a - b);
      if (yrs.length) return { from: "frem", say: [yrs.length === 1 ? `${name} tar ${fmtGrade(yrs[0])} år på fulltid.` : `${name} finnes fra ${fmtGrade(yrs[0])} til ${fmtGrade(yrs[yrs.length - 1])} år, etter hvor du går.`], links };
    }
    if (/tjen|lønn/.test(t)) {
      if (career) return { from: "frem", say: [`Lønnen for ${career.title} står på yrkessiden, med tall fra SSB der de finnes.`], links };
      return { from: "frem", say: ["Lønnen kommer an på hvilken jobb du får etterpå. Den finner du under Yrker."], links: [{ href: "/yrke", label: "Se yrkene" }, ...links] };
    }
    if (/krav|hvilke fag|r1|r2|matte|matematikk|trenger|må (jeg|man) ha/.test(t) && studies.length) {
      const math = studies.filter((s) => s.math).length;
      return { from: "frem", say: [math === studies.length ? `${oneName ? studies[0].name : upper(name)} krever Matematikk R1, eller S1 og S2.` : math ? `${math} av ${studies.length} studier krever Matematikk R1, eller S1 og S2.` : `Vi har ikke registrert krav om R1 på ${lower(studies[0].name)}.`, "Noen studier har flere krav. De står på hver studieside."], links };
    }
    if (/hvor\b|hvilke (skoler|steder|byer)|finnes/.test(t) && studies.length) {
      return { from: "frem", say: [studies.length === 1 ? "Jeg fant ett studium:" : `Jeg fant ${studies.length} studier${studies.length > 6 ? ". Her er seks av dem" : ""}:`], rows: studies.slice(0, 6).map((s) => [at(s), `${fmtGrade(s.yrs)} år`]), links };
    }
    if (career) return { from: "frem", say: [career.what, ...(career.other ? [career.other] : [])], links };
    const sub = studies[0].subject;
    if (sub) return { from: "frem", say: [`${studies[0].name}: ${sub.hook}`, `Typiske yrker er ${list(sub.jobs.slice(0, 4).map(lower))}.`], links };
    return { from: "frem", say: [`${studies[0].name} finnes ${studies.length === 1 ? "ett sted" : `${studies.length} steder`}. På studiesiden ser du krav, poenggrense og hva du lærer.`], links };
}

/* ---------- studies and the next question ---------- */

/** Several schools, several answers: say how many of them the grades reach. */
function fitAll(all: Indexed[], grades: GradeState): Pick["fit"] {
  // They have not said whether they have R1, so this is a fact and not a verdict.
  if (all.every((s) => s.math) && !grades.hasR1) return { state: "unk", text: "Krever R1, eller S1 og S2" };
  const known = all.filter((s) => s.points !== undefined);
  if (!known.length) return { state: "unk", text: "Ingen grense oppgitt" };
    const have = pointsFrom(parseGrade(grades.raw)!, grades.extra);
  const n = known.filter((s) => s.points! <= have).length;
  return { state: n ? "met" : "unmet", text: n ? `Over grensen ${n} av ${known.length} steder i 2026` : "Under grensen i 2026" };
}

export function pickOf(g: Suggestion, grades: GradeState): Pick {
  const many = g.all.length > 1, s = g.first, grade = parseGrade(grades.raw);
  return {
    key: g.subject ? `subject:${g.subject.key}` : g.name, name: g.name, hook: g.subject?.hook,
    href: many ? `/utforsk?q=${encodeURIComponent(g.name)}` : `/studie/${s.id}`,
    meta: `${s.deg === "Årsstudium" ? "1 år" : `${s.deg}, ${fmtGrade(s.yrs)} år`} · ${many ? `${g.all.length} steder` : `${s.uni}, ${s.loc}`}`,
    fit: grade ? (many || (s.math && !grades.hasR1) ? fitAll(g.all, grades) : fitOf(requirements(s, s, grade, grades.hasR1, grades.extra), s.country, s.points)) : undefined,
  };
}

const NO: Chip = { label: "Nei, alt er greit" };
type Ask = { id: string; when: (w: Wish[], g: GradeState, l: Suggestion[]) => boolean; make: (l: Suggestion[]) => { ask: string; chips: Chip[] } };

const has = (w: Wish[], kind: Wish["kind"]) => w.some((x) => x.kind === kind);
const subjects = (l: Suggestion[]) => {
  const seen = new Map<string, Suggestion>();
  l.forEach((g) => { if (g.subject && !seen.has(g.subject.key)) seen.set(g.subject.key, g); });
  return [...seen.values()].slice(0, 4);
};

const ASK: Ask[] = [
  {
    // The question that splits what we found the most: which of these directions?
    id: "split", when: (w, _, l) => !w.some((x) => x.leads) && subjects(l).length >= 3,
    make: (l) => {
      const s = subjects(l);
      return {
        ask: "Hva frister mest?",
        chips: [
          ...s.map((g): Chip => ({ label: g.subject!.jobs[0], wishes: [{ key: `like:more-${g.subject!.key}`, label: lower(g.subject!.jobs[0]), kind: "like", terms: g.subject!.words, weight: 3 }] })),
          { label: "Ingen av dem", ban: s.map((g) => ({ key: `subject:${g.subject!.key}`, label: g.name })) },
        ],
      };
    },
  },
  { id: "avoid", when: (w) => !has(w, "avoid") && !w.some((x) => x.leads) && !w.some((x) => x.rule === "nomath"), make: () => ({
    ask: "Er det noe du vil slippe?",
    chips: [{ label: "Mye matte", wishes: wishesOf(["rule:nomath"]) }, { label: "Blod", wishes: readText("ikke blod", []).wishes }, { label: "Skjerm hele dagen", wishes: readText("ikke skjerm", []).wishes }, { label: "Å undervise", wishes: wishesOf(["barn", "larebort"], "avoid") }, NO],
  }) },
  { id: "place", when: (w) => !has(w, "place"), make: () => ({
    ask: "Hvor vil du bo?",
    chips: [{ label: "Hvor som helst" }, ...([["Oslo-området", ["Oslo", "Akershus"]], ["Vestlandet", ["Rogaland", "Vestland", "Møre og Romsdal"]], ["Trøndelag", ["Trøndelag"]], ["Nord-Norge", ["Nordland", "Troms", "Finnmark"]], ["Sørlandet", ["Agder"]]] as [string, string[]][]).map(([l, p]): Chip => ({ label: l, wishes: [placeWish(l, p)] }))],
  }) },
  { id: "length", when: (w) => !has(w, "rule") && !w.some((x) => x.leads), make: () => ({
    ask: "Hvor lenge vil du studere?",
    chips: [{ label: "Ett år", wishes: [ruleWish("short", "ett år")] }, { label: "Tre år", wishes: [ruleWish("bachelor", "bachelor")] }, { label: "Fem år eller mer", wishes: [ruleWish("long", "fem år eller mer")] }, { label: "Vet ikke" }],
  }) },
  { id: "grades", when: (_, g) => !parseGrade(g.raw), make: () => ({ ask: "Hvilket snitt har du? Skriv for eksempel 4,6, så ser jeg hva det rekker til.", chips: [{ label: "Hopp over" }] }) },
];

const BROAD: Chip[] = [
  like("Ute i naturen", "natur"), like("Med mennesker", "omsorg", "barn"), like("Med hendene", "hender", "bygg"), like("Med tall og data", "matte", "kode"),
  like("Med ord og språk", "skrive", "sprak"), like("Med bilder og lyd", "film", "musikk", "tegne"), like("Med å lede og selge", "bedrift"),
];

/** Works out what to say after the wishes have changed. */
function suggest(ctx: Ctx, grades: GradeState, lead: string[], fresh = false): { msg: Answer; asked: string[]; shown: string[] } {
  const { state, rows, vocab } = ctx;
  const { wishes } = wishesFrom(state, vocab);
  const m = match(rows, wishes, state.banned.map((b) => b.key));
  if (!has(wishes, "like")) {
    return { msg: { from: "frem", say: lead.length ? lead : ["Helt greit, det er det mange som ikke vet."], ask: "Hvordan vil du helst jobbe?", chips: BROAD }, asked: state.asked, shown: state.shown };
  }
  if (!m.list.length) {
    return { msg: { from: "frem", say: [...lead, "Jeg fant ingen studier som passer til alt dette. Prøv å si det på en annen måte, eller ta bort noe."], chips: [{ label: "Se hva jeg gikk etter", open: "list" }] }, asked: state.asked, shown: state.shown };
  }
  const unseen = m.list.filter((g) => !state.shown.includes(g.name));
  const show = (fresh ? unseen : m.list).slice(0, 3);
  const last = [...state.chat].reverse().find((x): x is Answer => x.from === "frem" && !!x.picks?.length);
  const same = show.length > 0 && last?.picks?.map((p) => `${p.name}${p.fit?.text}`).join() === show.map((g) => pickOf(g, grades)).map((p) => `${p.name}${p.fit?.text}`).join();
  const say = same ? [...lead, "De tre forslagene er fortsatt de samme."] : [...lead];
  if (m.relaxed.length) say.push(`Jeg fant for få med ${list(m.relaxed)}, så jeg tok med flere.`);
  if (fresh && !show.length) say.push("Nå har jeg vist deg alt jeg fant. Fortell mer, så leter jeg videre.");
  const next = ASK.find((a) => !state.asked.includes(a.id) && a.when(wishes, grades, m.list));
  const q = next?.make(m.list);
  return {
    msg: {
      from: "frem", say, picks: same ? undefined : show.map((g) => pickOf(g, grades)), ask: q?.ask ?? "Vil du justere noe, så skriv det bare.",
      chips: q?.chips ?? [{ label: "Vis tre andre", say: "Vis tre andre" }, { label: "Se hele listen", open: "list" }],
    },
    asked: next ? [...state.asked, next.id] : state.asked,
    shown: [...new Set([...state.shown, ...show.map((g) => g.name)])],
  };
}

const intro = (added: Wish[]) => {
  const yes = [...new Set(added.filter((w) => w.kind === "like").map((w) => w.label))].slice(0, 3);
  const no = [...new Set(added.filter((w) => w.kind === "avoid").map((w) => w.label))];
  const rest = added.filter((w) => w.kind === "rule" || w.kind === "place").map((w) => w.label);
  const bits = [...yes, ...rest, ...no.map((x) => `ikke ${x}`)];
  return bits.length ? `Notert: ${bits.join(", ")}.` : "";
};

const TRADE = /flyvert\w*|kabin(ansatt|personal\w*)|frisør\w*|hudpleie\w*|elektriker|snekker(?!e)|tømrer|rørlegger|(bil)?mekaniker|baker|konditor|murer|blomsterdekoratør|gullsmed/;

/* ---------- one turn ---------- */

export function respond(ctx: Ctx, input: { text: string } | { chip: Chip }): Reply {
  const text = "text" in input ? input.text.trim() : input.chip.say ?? "";
  const you: Msg = { from: "you", text: "chip" in input ? input.chip.label : text };
  const base: InspireState = { ...ctx.state, chat: [...ctx.state.chat, you] };
  const done = (msg: Answer, state = base, grades?: Partial<GradeState>): Reply => ({ state: { ...state, chat: [...state.chat, msg] }, grades });
  const go = (state: InspireState, lead: string[], g = ctx.grades, patch?: Partial<GradeState>, fresh = false): Reply => {
    const r = suggest({ ...ctx, state }, g, lead, fresh);
    return done(r.msg, { ...state, asked: r.asked, shown: r.shown }, patch);
  };

  if ("chip" in input && !text) {
    const { wishes = [], ban = [] } = input.chip;
    const state = { ...base, boosts: [...base.boosts.filter((b) => !wishes.some((w) => w.key === b.key)), ...wishes], banned: [...base.banned, ...ban], dropped: base.dropped.filter((d) => !wishes.some((w) => w.key === d)) };
    if (ban.length) return go(state, ["Greit, da tar jeg bort dem. Hva med disse?"], ctx.grades, undefined, true);
    return go(state, [wishes.length ? intro(wishes) : "Greit."]);
  }

  const t = text.toLowerCase();
  if (ACUTE.test(t)) {
    return done({
      from: "frem", urgent: true,
      say: ["Det høres veldig tungt ut, og det er viktigere enn studievalg. Jeg er bare et program, så snakk med et menneske nå.", "Er det fare for liv, ring 113."],
      links: [{ href: "tel:116123", label: "Mental Helse, 116 123, døgnåpent" }, { href: "tel:116111", label: "Alarmtelefonen for barn og unge, 116 111" }, { href: "tel:113", label: "Ring 113" }],
    });
  }
  if (HEAVY.test(t)) {
    return done({
      from: "frem", say: ["Det høres tungt ut. Studievalget kan vente, og det går an å ombestemme seg senere.", "Snakk gjerne med noen du stoler på, helsesykepleieren på skolen, eller ring Mental Helse på 116 123. De har åpent hele døgnet."],
      links: [{ href: "tel:116123", label: "Ring 116 123" }, { href: "/hjelp", label: "Snakk med en karriereveileder" }],
    });
  }
  if (/^(begynn|start) på nytt/.test(t)) return { state: { ...base, text: "", more: [], boosts: [], banned: [], dropped: [], asked: [], shown: [], topic: "", picks: {}, others: {}, chat: [] } };
  if (/^(hei|hallo|heisann|yo|hey|god (morgen|dag|kveld))[\s!.]*$/.test(t)) return done({ from: "frem", say: ["Hei! Fortell meg noe du liker, et fag du er god i, eller en jobb du har tenkt på."], chips: OPENING.chips });
  if (/^(tusen )?takk|^supert?[\s!.]*$|^bra[\s!.]*$/.test(t)) return done({ from: "frem", say: ["Bare hyggelig! Lagre studiene du liker, så kan du sammenligne dem senere."], links: [{ href: "/lagret", label: "Se det du har lagret" }] });
  if (/(vis|gi meg|finn|noen) .*(andre|flere)|^(flere|andre|neste|noe annet)|ingen av (dem|disse)/.test(t)) return go(base, ["Her er noen andre:"], ctx.grades, undefined, true);

  const g = gradesIn(text) ?? (parseGrade(text) ? { raw: text.replace(".", ",") } : null);
  const grades = { ...ctx.grades, ...g };
  const reply = answer(text, ctx, grades);
  if (reply) {
    const about = subjectIn(text, ctx);
    return done(reply, about ? { ...base, topic: about.name } : base, g ?? undefined);
  }

  const before = wishesFrom(base, ctx.vocab).wishes.map((w) => w.key);
  const read = readAll(text, ctx.vocab, 3);
  const job = read.wishes.find((w) => w.leads);
  const state = { ...base, more: [...base.more, text], topic: job?.label ?? base.topic };
  // Said to be without R1: leave out what requires it.
  if (/(ikke|uten|mangler)\s+(\S+\s+){0,2}(r1|realfagsmatte)(?![a-zæøå0-9])/.test(t) && !state.boosts.some((b) => b.rule === "nomath")) state.boosts = [...state.boosts, ruleWish("nomath", "uten krav om R1")];
  const added = wishesFrom(state, ctx.vocab).wishes.filter((w) => !before.includes(w.key));
  // A named job says it all; the interests around it need no mention.
  const told = job ? added.filter((w) => w.kind !== "like" || w.leads) : added.filter((w) => !(w.kind === "avoid" && added.some((x) => x !== w && x.key.startsWith("avoid:yrke-"))) || w.key.startsWith("avoid:yrke-"));
  const lead: string[] = [];
  if (g?.raw) lead.push(`Da regner jeg med ${g.raw}${parseGrade(g.raw)?.kind === "snitt" ? " i snitt" : " poeng"}.`);
  const trade = t.match(TRADE);
  if (trade && !job) {
    return done({ from: "frem", say: [/flyvert|kabin/.test(trade[0]) ? "Kabinansatte får opplæring hos flyselskapene, så det søker du ikke gjennom Samordna opptak." : "Det lærer du på yrkesfag på videregående, ikke gjennom Samordna opptak. Har du fagbrev, kan du bygge på med fagskole."], links: [{ href: "/andre-veier#fagskole", label: "Mer om fagskole" }, { href: "/hjelp", label: "Snakk med en veileder" }], ask: "Vil du se studier som ligner?", chips: [{ label: "Ja, vis meg", wishes: wishesOf(/flyvert|kabin/.test(trade[0]) ? ["reise"] : /frisør|hud|blomst|gullsmed/.test(trade[0]) ? ["design"] : /bak|kondit/.test(trade[0]) ? ["mat"] : ["hender"], "like", 2) }] }, base, g ?? undefined);
  }
  const off = read.jobs.find((j) => !j.study);
  if (off) {
    return done({ from: "frem", say: [`${upper(off.title)}: ${off.what}`, off.other ?? "Den utdanningen går ikke gjennom Samordna opptak."], links: [{ href: `/yrke/${off.slug}`, label: `Veien til ${off.title}` }], ask: "Vil du se noe som ligner?", chips: [{ label: "Ja, vis meg", wishes: read.wishes.filter((w) => w.kind === "like") }] }, base, g ?? undefined);
  }
  if (!added.length && !g) {
    if (ASKS.test(t) || !/ikke|usikker|aner|vet/.test(t)) {
      const what = read.unknown.length ? `Jeg fant ingen studier på ${list(read.unknown.slice(0, 3).map((u) => `«${u}»`))}.` : ASKS.test(t) ? "Det kan jeg ikke svare sikkert på." : "Det skjønte jeg ikke helt.";
      return done({ from: "frem", say: [what, "Prøv med et fag, en hobby eller en jobb. En veileder kan svare på resten, helt gratis."], links: [{ href: "/hjelp", label: "Snakk med en veileder" }, { href: "/forklart", label: "Slik fungerer opptak" }] });
    }
    return go(base, []);
  }
  if (g?.hasR1 && !ctx.grades.hasR1) lead.push("Da regner jeg med at du har R1, eller S1 og S2.");
  const line = intro(told);
  if (line) lead.push(line);
  if (read.unknown.length) lead.push(`«${read.unknown[0]}» fant jeg ingen studier på.`);
  return go(state, lead, grades, g ?? undefined);
}
