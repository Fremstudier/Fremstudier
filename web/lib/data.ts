// Shared types, rules and the hand-checked data (US schools, Lånekassen, texts).
// The full Norwegian catalogue from Samordna opptak is server-only: see catalog.ts.
// Every fact has a source and a check date; anything unchecked is null.

export const FIELDS = [
  "Helse og sosial",
  "Historie og religion",
  "Idrett og friluftsliv",
  "IT og informatikk",
  "Jus og politi",
  "Kunst og musikk",
  "Landbruk og fiskeri",
  "Lærer og lektor",
  "Matte og naturfag",
  "Media og journalistikk",
  "Pedagogikk",
  "Reiseliv",
  "Samfunn og psykologi",
  "Språk og litteratur",
  "Teknologi og ingeniør",
  "Økonomi og ledelse",
  "Annet",
] as const;
export type Field = (typeof FIELDS)[number];

export type Country = "Norge" | "USA";
export type Photo = { src: string; width: number; height: number; alt: string; artist: string; license: string; licenseUrl: string; page: string };
export type Source = { label: string; url: string };

export type University = {
  kind?: "fagskole";
  /** Registered students, DBH, autumn 2025. */
  students?: number;
  email?: string;
  phone?: string;
  id: string;
  name: string;
  country: Country;
  city: string;
  deadline: string;
  deadlineNote?: string;
  /** USD per year for international students; null when it varies or is unchecked. */
  tuition: number | null;
  tuitionNote?: string;
  /** NOK per semester; null until checked against the school's own page. */
  semesterFee: number | null;
  english?: string;
  note?: string;
  checked: string;
  sources: Source[];
};

export type Program = {
  id: string;
  name: string;
  deg: string;
  yrs: number;
  field: Field;
  uni: string;
  url: string;
  /** Teaching location, when the school has several campuses. */
  loc?: string;
  /** Overrides the school's deadline (early admission). */
  deadline?: string;
  /** The school charges tuition for this study (private schools). */
  fee?: boolean;
  online?: boolean;
  partTime?: boolean;
  /** Samordna opptak: study code and requirement code. */
  soCode?: string;
  reqCode?: string;
  /** Needs Matematikk R1 (or S1 + S2). */
  math: boolean;
  /** Subject requirements beyond R1 that the check cannot read from a grade. */
  subjects?: string[];
  /** Cut-off 2026, førstegangsvitnemålskvoten. 0 means every qualified applicant got an offer. */
  points?: number;
  /** Cut-off 2026 after the supplementary round, first-time quota. */
  pointsSupp?: number;
  /** Cut-off 2026, ordinær kvote (konkurransepoeng). */
  pointsOrd?: number;
  places?: number;
  /** DBH: share of the cohort finishing on normal time and share dropping out, in percent. */
  done?: number;
  dropped?: number;
  cohort?: number;
  /** Cut-offs by year: [year, first-time quota, ordinary quota]. */
  hist?: [number, number | null, number | null][];
  /** Applicants by year: [year, all, first choice, places, qualified, offers]. */
  apps?: [number, number | null, number | null, number | null, number | null, number | null][];
  /** Share of women among first-choice applicants in 2026, in percent. */
  women?: number;
  /** Samordna opptak's subject words. */
  tags?: string[];
  credits?: number;
  county?: string;
  /** Start month: 8 = August, 1 = January. */
  start?: number;
  /** Samordna opptak's own note on the study. */
  note?: string;
  blended?: boolean;
  isNew?: boolean;
  gender?: { points: number; gender: string };
  quotas?: string[];
  /** Overrides the university's tuition when the school charges by college. */
  tuition?: number | null;
  tuitionNote?: string;
  careers?: string[];
  desc?: string;
};

export const SO_SEARCH = "https://sok.samordnaopptak.no/#/admissions/18";
export const NO_CHECKED = "03.11.2026";

// Norwegian schools with hand-checked extras; the catalogue fills in the rest.
export const NO_PILOT_SCHOOLS: University[] = [
  {
    id: "uio", name: "Universitetet i Oslo", country: "Norge", city: "Oslo", deadline: "15. april", deadlineNote: "Samordna opptak",
    tuition: 0, semesterFee: null, checked: NO_CHECKED,
    sources: [{ label: "Samordna opptak, studieoversikten 2026", url: SO_SEARCH }],
  },
  {
    id: "ntnu", name: "NTNU", country: "Norge", city: "Trondheim", deadline: "15. april", deadlineNote: "Samordna opptak",
    tuition: 0, semesterFee: null, checked: NO_CHECKED,
    sources: [{ label: "Samordna opptak, studieoversikten 2026", url: SO_SEARCH }],
  },
  {
    id: "uib", name: "Universitetet i Bergen", country: "Norge", city: "Bergen", deadline: "15. april", deadlineNote: "Samordna opptak",
    tuition: 0, semesterFee: null, checked: NO_CHECKED,
    sources: [{ label: "Samordna opptak, studieoversikten 2026", url: SO_SEARCH }],
  },
  {
    id: "uit", name: "UiT Norges arktiske universitet", country: "Norge", city: "Tromsø", deadline: "15. april", deadlineNote: "Samordna opptak",
    tuition: 0, semesterFee: null, checked: NO_CHECKED,
    sources: [{ label: "Samordna opptak, studieoversikten 2026", url: SO_SEARCH }],
  },
];

export const US_UNIVERSITIES: University[] = [
  {
    id: "ucla", name: "University of California, Los Angeles (UCLA)", country: "USA", city: "Los Angeles, California",
    deadline: "30. nov.", deadlineNote: "for opptak høsten 2027",
    tuition: 55700, tuitionNote: "Foreløpig sats for 2026–2027: skolepenger og avgifter for studenter fra utlandet.",
    semesterFee: null,
    english: "TOEFL 100 eller IELTS 7,5 regnes som konkurransedyktig. Det er ikke et minstekrav.",
    note: "På Lånekassens liste over skoler som gir utvidet stipend til skolepenger i 2026–2027.",
    checked: NO_CHECKED,
    sources: [
      { label: "UCLA Financial Aid, cost of attendance 2026–27", url: "https://financialaid.ucla.edu/go/coa" },
      { label: "UCLA International Admission Guide", url: "https://admission.ucla.edu/sites/default/files/documents/UCLA-International-Admission-Guide-2026.pdf" },
      { label: "Lånekassen, liste for utvidet stipend 2026–2027", url: "https://lanekassen.no/en-US/presse-og-samfunnskontakt/nyheter/kvalifiseringsliste-2026-2027/" },
    ],
  },
  {
    id: "utexas", name: "University of Texas at Austin", country: "USA", city: "Austin, Texas",
    deadline: "1. des.", deadlineNote: "Early action 15. okt.",
    tuition: null, tuitionNote: "Varierer etter fakultet: 42 554 til 51 106 USD i året for 2026–2027.",
    semesterFee: null,
    english: "Minst TOEFL 79, IELTS 6,5 (Academic) eller Duolingo 115.",
    note: "På Lånekassens liste over skoler som gir utvidet stipend til skolepenger i 2026–2027.",
    checked: NO_CHECKED,
    sources: [
      { label: "UT Austin, tuition tables 2026–27", url: "https://catalog.utexas.edu/general-information/registration-tuition-and-fees/tuition-and-fees/tables-tuition-for-fall-and-spring/" },
      { label: "UT Austin, international students", url: "https://admissions.utexas.edu/info-for/international-students/" },
      { label: "Lånekassen, liste for utvidet stipend 2026–2027", url: "https://lanekassen.no/en-US/presse-og-samfunnskontakt/nyheter/kvalifiseringsliste-2026-2027/" },
    ],
  },
  {
    id: "uw", name: "University of Washington", country: "USA", city: "Seattle, Washington",
    deadline: "15. nov.",
    tuition: 44580, tuitionNote: "Vedtatt skolepenger for 2026–2027 for studenter fra utlandet, Seattle.",
    semesterFee: null,
    english: "Minst TOEFL 4,0 (ny skala), IELTS 6,0 eller Duolingo 110.",
    note: "UW gir ikke økonomisk støtte til internasjonale bachelorstudenter. På Lånekassens liste for utvidet stipend i 2026–2027.",
    checked: NO_CHECKED,
    sources: [
      { label: "UW, estimated annual cost of attendance 2026–27", url: "https://www.washington.edu/opb/tuition-fees/estimated-annual-cost-of-attendance-for-first-year-undergraduates/" },
      { label: "UW Admissions, English proficiency", url: "https://admit.washington.edu/apply/first-year/how-to-apply/english-proficiency/" },
      { label: "Lånekassen, liste for utvidet stipend 2026–2027", url: "https://lanekassen.no/en-US/presse-og-samfunnskontakt/nyheter/kvalifiseringsliste-2026-2027/" },
    ],
  },
];

const PSY_DESC = "Hvordan mennesker tenker, føler og handler, og hvordan man forsker på det. Bachelorgraden er også veien videre mot profesjonsstudiet hvis du vil bli psykolog.";
const PSY_CAREERS = ["Rådgiver", "HR-medarbeider", "Psykolog etter profesjonsstudiet"];
const INF_DESC = "Programmering, algoritmer og hvordan datasystemer bygges og fungerer.";
const INF_CAREERS = ["Utvikler", "Dataanalytiker", "IT-konsulent"];
const ECON_DESC = "Hvordan markeder, bedrifter og land tar valg om penger og ressurser.";
const ECON_CAREERS = ["Økonom", "Analytiker", "Rådgiver"];

export const US_PROGRAMS: Program[] = [
  { id: "ucla-psychology", name: "Psychology", deg: "Bachelor", yrs: 4, field: "Samfunn og psykologi", uni: "ucla", url: "https://admission.ucla.edu/", math: false, careers: PSY_CAREERS, desc: PSY_DESC.split(".")[0] + "." },
  { id: "ucla-cs", name: "Computer Science", deg: "Bachelor", yrs: 4, field: "IT og informatikk", uni: "ucla", url: "https://admission.ucla.edu/", math: false, careers: INF_CAREERS, desc: INF_DESC },
  { id: "ucla-economics", name: "Economics", deg: "Bachelor", yrs: 4, field: "Økonomi og ledelse", uni: "ucla", url: "https://admission.ucla.edu/", math: false, careers: ECON_CAREERS, desc: ECON_DESC },
  { id: "utexas-psychology", name: "Psychology", deg: "Bachelor", yrs: 4, field: "Samfunn og psykologi", uni: "utexas", url: "https://admissions.utexas.edu/info-for/international-students/", math: false, tuition: 42554, tuitionNote: "College of Liberal Arts, 2026–2027.", careers: PSY_CAREERS, desc: PSY_DESC.split(".")[0] + "." },
  { id: "utexas-cs", name: "Computer Science", deg: "Bachelor", yrs: 4, field: "IT og informatikk", uni: "utexas", url: "https://admissions.utexas.edu/info-for/international-students/", math: false, careers: INF_CAREERS, desc: INF_DESC },
  { id: "utexas-economics", name: "Economics", deg: "Bachelor", yrs: 4, field: "Økonomi og ledelse", uni: "utexas", url: "https://admissions.utexas.edu/info-for/international-students/", math: false, tuition: 42554, tuitionNote: "College of Liberal Arts, 2026–2027.", careers: ECON_CAREERS, desc: ECON_DESC },
  { id: "uw-psychology", name: "Psychology", deg: "Bachelor", yrs: 4, field: "Samfunn og psykologi", uni: "uw", url: "https://admit.washington.edu/", math: false, careers: PSY_CAREERS, desc: PSY_DESC.split(".")[0] + "." },
  { id: "uw-cs", name: "Computer Science", deg: "Bachelor", yrs: 4, field: "IT og informatikk", uni: "uw", url: "https://admit.washington.edu/", math: false, careers: INF_CAREERS, desc: INF_DESC },
  { id: "uw-economics", name: "Economics", deg: "Bachelor", yrs: 4, field: "Økonomi og ledelse", uni: "uw", url: "https://admit.washington.edu/", math: false, careers: ECON_CAREERS, desc: ECON_DESC },
];

export const usUniById = (id: string) => US_UNIVERSITIES.find((u) => u.id === id)!;

// Karaktersjekk: veiledning, ikke opptaksvedtak. Tre tilstander per krav.
export type ReqState = "met" | "unmet" | "unk";
export type Requirement = { what: string; state: ReqState; detail: string };

export const fmtUsd = (n: number) => n.toLocaleString("nb-NO") + " USD";
export const fmtNok = (n: number) => Math.round(n).toLocaleString("nb-NO") + " kr";
export const fmtGrade = (n: number) => String(n).replace(".", ",");

/** Tuition for a study: the study's own figure wins over the school's. */
export function tuitionOf(p: Program, u: University) {
  return p.tuition !== undefined ? { amount: p.tuition, note: p.tuitionNote } : { amount: u.tuition, note: u.tuitionNote };
}

/** Short price line for lists and facts. */
export function priceOf(p: Program, u: University) {
  if (u.country === "Norge") {
    if (p.fee) return "Skolepenger, se skolen";
    return u.semesterFee === null ? "Ingen skolepenger" : `${fmtNok(u.semesterFee)} i semesteravgift`;
  }
  const t = tuitionOf(p, u);
  return t.amount === null ? "Varierer, se skolen" : `${fmtUsd(t.amount)} i året`;
}

// What the student typed: a grade average (1–6) or Norwegian admission points.
// Norwegian points go well above 6: skolepoeng = snitt × 10 + realfags- og
// språkpoeng (max 4), konkurransepoeng adds alderspoeng and tilleggspoeng.
export type GradeInput = { kind: "snitt"; value: number } | { kind: "poeng"; value: number };

export const MAX_POINTS = 74;
export const MAX_EXTRA = 4;

// Strict: "4,6", "4.65" or "52,4". "4,65,1" and anything outside 1–6 or 10–74 is rejected.
export function parseGrade(raw: string): GradeInput | null {
  const s = raw.trim();
  if (!/^\d{1,2}([.,]\d{1,2})?$/.test(s)) return null;
  const n = Number(s.replace(",", "."));
  if (n >= 1 && n <= 6) return { kind: "snitt", value: n };
  if (n >= 10 && n <= MAX_POINTS) return { kind: "poeng", value: n };
  return null;
}

const round1 = (n: number) => Math.round(n * 10) / 10;

/** Skolepoeng from a grade average plus realfags-/språkpoeng, or points typed directly. */
export function pointsFrom(input: GradeInput, extra: number) {
  return input.kind === "snitt" ? round1(input.value * 10 + extra) : input.value;
}

export function requirements(p: Pick<Program, "points" | "math" | "subjects"> & { reqText?: string }, u: Pick<University, "country" | "english">, input: GradeInput | null, hasR1: boolean, extra = 0): Requirement[] {
  const r: Requirement[] = [];
  if (u.country === "Norge") {
    const need = p.points ?? null;
    if (input === null) {
      r.push({ what: "Skolepoeng", state: "unk", detail: "Skriv inn snittet ditt (1,0–6,0) eller poengene dine." });
    } else if (need === null) {
      r.push({ what: "Skolepoeng", state: "unk", detail: "Vi har ikke kontrollert poenggrensen ennå." });
    } else {
      const have = pointsFrom(input, extra);
      const how = input.kind === "snitt" ? ` (snitt ${fmtGrade(input.value)} × 10${extra ? ` + ${fmtGrade(extra)} realfags- og språkpoeng` : ""})` : "";
      r.push(
        need === 0
          ? { what: "Skolepoeng", state: "met", detail: `Du har ${fmtGrade(have)} poeng${how}. I 2026 fikk alle kvalifiserte søkere tilbud.` }
          : { what: "Skolepoeng", state: have >= need ? "met" : "unmet", detail: `Du har ${fmtGrade(have)} poeng${how}. Poenggrensen i 2026 var ${fmtGrade(need)} for førstegangsvitnemål.` },
      );
    }
    r.push({ what: "Generell studiekompetanse", state: "unk", detail: "Sjekkes av Samordna opptak når du søker." });
  } else {
    r.push({ what: "Karakterer fra videregående", state: "unk", detail: "Ingen fast snittgrense. Skolen vurderer hele søknaden: karakterer, essay og aktiviteter." });
  }
  if (p.math) {
    r.push(
      hasR1
        ? { what: "Matematikk R1 (eller S1 og S2)", state: "met", detail: "Du har krysset av for faget." }
        : { what: "Matematikk R1 (eller S1 og S2)", state: "unmet", detail: "Studiet krever dette faget. Har du det, kryss av over." },
    );
  }
  if (p.reqText) r.push({ what: "Spesielle krav", state: "unk", detail: p.reqText });
  for (const s of p.subjects ?? []) r.push({ what: s, state: "unk", detail: "Sjekk at faget står på vitnemålet ditt." });
  if (u.english) r.push({ what: "Engelsktest", state: "unk", detail: u.english });
  return r;
}

/** One short, verdict-free label for how a study looks against the grades typed in. */
export function fitOf(reqs: Requirement[], country: Country, points?: number): { state: ReqState; text: string } {
  const unmet = reqs.filter((r) => r.state === "unmet");
  if (unmet.some((r) => r.what.startsWith("Matematikk"))) return { state: "unmet", text: "Krever R1" };
  if (unmet.length) return { state: "unmet", text: "Under grensen i 2026" };
  if (country === "USA") return { state: "unk", text: "Ingen fast grense" };
  if (points === undefined) return { state: "unk", text: "Ingen grense oppgitt" };
  if (points === 0) return { state: "met", text: "Alle kom inn i 2026" };
  return { state: "met", text: "Over grensen i 2026" };
}

// LÅNEKASSEN: real rates. Each figure carries its source and the date we
// checked it. Update every study year.
export const LANEKASSEN = {
  year: "2026–2027",
  basicLoan: 170368,
  months: 11,
  maxGrantShare: 0.4,
  oneYearGrantShare: 0.15,
  extendedGrantThreshold: 165956,
  checked: "03.11.2026",
  sources: {
    basicLoan: "https://lanekassen.no/en-US/presse-og-samfunnskontakt/nyheter/studere-til-hosten-2026/",
    grant: "https://lanekassen.no/en-US/grants-and-loans/omgjoring-av-basislan/",
    abroad: "https://lanekassen.no/en-US/grants-and-loans/abroad/university-and-university-college-education-abroad/enhanced-grant/",
  },
};

// Samordna opptak: real rules.
export const OPPTAK = {
  checked: "03.11.2026",
  note: "Fra opptaket til studieåret 2028–2029 halveres realfagspoengene til maks 2, og språkpoeng fjernes.",
  sources: {
    points: "https://utdanning.no/tema/soknad_og_opptak/slik_beregner_du_poeng",
    newRules: "https://www.regjeringen.no/no/aktuelt/slik-blir-de-nye-reglene-for-opptak-til-hoyere-utdanning/id3118553/",
    codes: "https://www.samordnaopptak.no/universitet-og-hogskole/opptakskrav/spesielle-opptakskrav/liste-over-kravkoder.html",
  },
};

export const FAQ: [string, string][] = [
  ["Koster Frem noe for meg?", "Nei. Frem er gratis for deg som elev og forelder. Skolene betaler for tjenestene sine."],
  ["Hvordan tjener Frem penger?", "Skoler kan betale for egne verktøy og for merkede plasser. Betalt synlighet kan aldri endre rekkefølgen i søk og lister, og den er alltid merket."],
  ["Hvor kommer opplysningene fra?", "Fra Samordna opptak, Lånekassen og skolenes egne sider. Hver opplysning viser kilden og datoen vi sist kontrollerte den. Har vi ikke kontrollert noe, sier vi det."],
  ["Gir karaktersjekken meg plass?", "Nei. Den viser om du oppfyller kravene slik de står, og hva poenggrensen var i fjor. Skolen avgjør selv hvem som får plass, og grensene endrer seg hvert år."],
  ["Hva gjør dere med mine data?", "Så lite som mulig. Du trenger ikke logge inn for å utforske. Vi selger aldri personopplysninger, og for deg under 18 gjelder egne regler for samtykke."],
];


// Campus photos, self-hosted in public/campus. Free licences from Wikimedia Commons;
// CC BY-SA images must keep the credit and licence link next to them.
export const PHOTOS: Record<string, Photo> = {
  uio: { src: "/campus/uio.jpg", width: 1920, height: 1022, alt: "Frederikkeplassen på Blindern, Universitetet i Oslo", artist: "Helge Høifødt", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Universitetet_i_Oslo_Blindern_plassen_foran_Frederikke.jpg" },
  ntnu: { src: "/campus/ntnu.jpg", width: 1920, height: 1285, alt: "Hovedbygningen på Gløshaugen, NTNU", artist: "Leonhard Lenz", license: "CC0", licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", page: "https://commons.wikimedia.org/wiki/File:Hovedbygningen_Gl%C3%B8shaugen_Trondheim_2022-08-18_01.jpg" },
  uib: { src: "/campus/uib.jpg", width: 1920, height: 1440, alt: "Museplass 1, Universitetet i Bergen", artist: "HMPinnsvinet", license: "Fri bruk (public domain)", licenseUrl: "", page: "https://commons.wikimedia.org/wiki/File:University_of_Bergen,_Rector_s_Office,_Museplass_1.jpg" },
  uit: { src: "/campus/uit.jpg", width: 1920, height: 1440, alt: "Campus i Breivika, UiT i Tromsø", artist: "Edricson", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", page: "https://commons.wikimedia.org/wiki/File:University_of_Troms%C3%B8_Breivika_campus.JPG" },
  ucla: { src: "/campus/ucla.jpg", width: 1920, height: 1152, alt: "Royce Hall, UCLA", artist: "Beyond My Ken", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:2019_UCLA_Royce_Hall_2.jpg" },
  utexas: { src: "/campus/utexas.jpg", width: 1920, height: 1280, alt: "Main Building og tårnet, University of Texas at Austin", artist: "Daderot", license: "CC0", licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", page: "https://commons.wikimedia.org/wiki/File:Main_Building_(University_of_Texas_at_Austin)_-_DSC08595.jpg" },
  uw: { src: "/campus/uw.jpg", width: 1920, height: 1440, alt: "Suzzallo Library og Red Square, University of Washington", artist: "HMPinnsvinet", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", page: "https://commons.wikimedia.org/wiki/File:UDub_Red_Square_Suzzallo_Library.jpg" },
};

// What each study is about, written by Frem from the school's own programme page
// (source: the study's url, checked 03.11.2026). Missing parts are left out.
export type StudyText = { learn: string; structure?: string; after?: string };

/** Keyed by Samordna opptak study code. */
export const STUDY_TEXT: Record<string, StudyText> = {
  "185876": {
    learn: "Du får en bred innføring i psykologi og ser faget fra flere vinkler: sosialpsykologi, utviklingspsykologi, personlighetspsykologi og kognitiv psykologi.",
    structure: "Bachelor på tre år og 180 studiepoeng.",
  },
  "185829": {
    learn: "Du trener på å utvikle og analysere digitale løsninger og algoritmene bak alt fra mobilapper til store datasystemer. Studiet handler om å løse problemer og lage nye IT-løsninger.",
    structure: "Bachelor på tre år og 180 studiepoeng.",
  },
  "185724": {
    learn: "Du lærer juridisk metode og sammenhengen mellom internasjonal og norsk rett, verdiene bak retten og forholdet mellom rett og samfunn. Du trener på å analysere rettslige spørsmål kritisk og etisk, og på å argumentere skriftlig og muntlig.",
    structure: "Femårig master på 300 studiepoeng. Du kan spesialisere deg i ulike rettsområder og kombinere jus med andre fag.",
    after: "Mange blir advokater, dommere eller jurister i offentlig sektor.",
  },
  "194876": {
    learn: "Du lærer å forstå og forklare hvordan mennesker oppfører seg, føler og tenker, sett fra flere psykologiske perspektiver. Du lærer også om fagets historie og vitenskapelige metoder.",
    structure: "Treårig bachelor på heltid, med fordypning i psykologi og et breddeår.",
    after: "Du kan blant annet jobbe som miljøterapeut, innen HR og rekruttering, i media eller med undervisning.",
  },
  "194395": {
    learn: "Du får bred kunnskap om programmering, systemutvikling, programvare og kommunikasjonssystemer, og lærer hvordan en datamaskin er bygd opp.",
    structure: "Treårig heltidsstudium i Trondheim. Halvparten er IT-fag og resten valgfag, som du kan bruke til fordypning eller andre fag. Utveksling er lagt til rette.",
    after: "Du kan jobbe som systemutvikler, programmerer, IT-konsulent eller prosjektleder, eller ta en toårig master ved NTNU.",
  },
  "194055": {
    learn: "Studiet kombinerer teori og praksis, så du får erfaring med hvordan det er å jobbe som sykepleier. Det bygger på yrkesetiske retningslinjer og gir en flerkulturell forståelse av helse og sykdom.",
    structure: "Treårig fulltidsstudium med fem praksisperioder på 8–10 uker i sykehus og kommunehelsetjenesten.",
    after: "Du blir kvalifisert til sykepleiearbeid i alle deler av helsetjenesten.",
  },
  "184876": {
    learn: "Du lærer om følelser, tenkning, læring, personlighet og atferd, og hvordan biologiske prosesser påvirker oss. Du lærer også å drøfte etiske dilemmaer og vurdere forskningsmetoder.",
    structure: "Treårig bachelor på 180 studiepoeng: 30 studiepoeng innføring, 90 i generell psykologi og 60 valgfrie. Utveksling anbefales i femte semester, og du avslutter med en bacheloroppgave.",
    after: "Aktuelle jobber er innen undervisning, saksbehandling, konsulentarbeid, media og ideelle organisasjoner, eller du kan ta en master i psykologi.",
  },
  "184832": {
    learn: "Du lærer å programmere og lage programmer som oppfører seg intelligent, og hvordan maskiner kan lære av eksempler. Du lærer også å tenke på etikk og bærekraft når du lager løsninger.",
    structure: "Treårig bachelor med tre emner per semester og lab eller seminar to ganger i uka. I fjerde semester kan du reise på utveksling.",
    after: "Du kan jobbe som programvare- eller produktutvikler for KI-produkter, eller ta en master i informatikk eller informasjonsvitenskap.",
  },
  "184740": {
    learn: "Du lærer hvordan organene fungerer, hva som skjer i kroppen ved sykdom og hva som påvirker helsen. Teori kombineres med undervisning nær pasientene.",
    structure: "Seks år (360 studiepoeng). De tre første årene er i Bergen for alle, praksis starter fjerde studieår, og du kan reise på utveksling uten å bli forsinket.",
    after: "Studiet gir autorisasjon som lege og kvalifiserer til de første legestillingene, med mulighet for å spesialisere deg.",
  },
  "186876": {
    learn: "Studiet dekker biologisk, kognitiv, sosial-, personlighets- og utviklingspsykologi. Du får også verktøy til å tenke kritisk og lære selvstendig.",
    structure: "Treårig bachelor i Tromsø. I andre studieår kan du reise på utveksling i ett eller to semestre. Undervisningen er hovedsakelig på norsk.",
    after: "Du kan jobbe med konsulentarbeid, HR, miljøterapi eller undervisning, eller ta master i psykologi ved UiT.",
  },
  "186395": {
    learn: "Du lærer hvordan datamaskiner fungerer, både maskinvare og programvare, og om algoritmer og datasikkerhet. Du lærer å lage pålitelige programmer alene og i team, og om teknologiens betydning for samfunnet.",
    structure: "Treårig bachelor i Tromsø med forelesninger, gruppearbeid og datalab. Undervisningen er på norsk, men noen fag er på engelsk.",
    after: "Du kan jobbe som dataingeniør eller ta en master, for eksempel i Computer Science i Tromsø eller Bodø.",
  },
  "186050": {
    learn: "Du lærer å ta vare på pasienter gjennom forebyggende, behandlende, rehabiliterende og lindrende sykepleie. Du trener også på praktiske ferdigheter, legemidler, kommunikasjon og samarbeid med andre yrker.",
    structure: "Treårig fulltidsstudium der praksis utgjør halvparten: fire perioder på åtte uker innen kirurgi, medisin, psykisk helse og hjemmesykepleie.",
    after: "Som autorisert sykepleier kan du jobbe på sykehus, sykehjem eller i hjemmesykepleien, i Norge og i EU.",
  },
};

// A US bachelor works differently from a Norwegian one. General facts, not
// school-specific: always check the school's own pages.
export const US_DEGREE_NOTE =
  "En bachelor i USA tar som regel fire år. De første årene tar du ofte fag fra flere områder før du fordyper deg i hovedfaget ditt (major). Hvordan og når du velger major, varierer fra skole til skole.";

// Key facts about each school. Sources: Store norske leksikon for the Norwegian
// schools (checked 03.11.2026), the schools' own facts pages for the US ones.
export type SchoolFacts = { facts: string[]; source: Source };

export const SCHOOL_FACTS: Record<string, SchoolFacts> = {
  uio: {
    facts: ["Grunnlagt i 1811 og Norges eldste universitet.", "Rundt 26 500 studenter og 7200 ansatte (2024).", "Hovedcampus på Blindern i Oslo, åtte fakulteter.", "Universitetsbiblioteket er Norges største fag- og forskningsbibliotek."],
    source: { label: "Store norske leksikon: Universitetet i Oslo", url: "https://snl.no/Universitetet_i_Oslo" },
  },
  ntnu: {
    facts: ["Etablert i 1996. Røttene går tilbake til Norges tekniske høgskole, som åpnet i 1910.", "Norges største universitet, med rundt 44 000 studenter.", "Campus i Trondheim, Gjøvik og Ålesund.", "Åtte fakulteter og Vitenskapsmuseet."],
    source: { label: "Store norske leksikon: NTNU", url: "https://snl.no/Norges_teknisk-naturvitenskapelige_universitet" },
  },
  uib: {
    facts: ["Vedtatt av Stortinget i 1946 og åpnet i 1948. Røttene går tilbake til Bergens Museum fra 1825.", "Over 20 000 studenter (2024).", "Hovedcampus på Nygårdshøyden i Bergen, sju fakulteter."],
    source: { label: "Store norske leksikon: Universitetet i Bergen", url: "https://snl.no/Universitetet_i_Bergen" },
  },
  uit: {
    facts: ["Vedtatt av Stortinget i 1968 og åpnet i 1972.", "Hovedcampus i Tromsø, og studiesteder fra Svalbard til Kirkenes.", "Tromsø Museum fra 1872 og Nordlysobservatoriet fra 1928 er eldre enn universitetet selv."],
    source: { label: "Store norske leksikon: UiT Norges arktiske universitet", url: "https://snl.no/UiT_Norges_arktiske_universitet" },
  },
  ucla: {
    facts: ["46 678 studenter, hvorav 33 040 på bachelornivå.", "Studentene kommer fra 107 land."],
    source: { label: "UCLA Facts and Figures", url: "https://www.ucla.edu/about/facts-and-figures" },
  },
  utexas: {
    facts: ["Grunnlagt i 1883.", "55 172 studenter høsten 2026, hvorav 44 675 på bachelornivå.", "16 fakulteter og skoler med 156 bachelorprogrammer.", "Idrettsutøvere fra UT Austin har vunnet 178 olympiske medaljer."],
    source: { label: "UT Austin Facts and Figures", url: "https://www.utexas.edu/about/facts-and-figures" },
  },
  uw: {
    facts: ["Grunnlagt i 1861.", "Mer enn 60 000 studenter hvert år, på campus i Seattle, Bothell og Tacoma.", "Åtte nobelprisvinnere har jobbet ved universitetet."],
    source: { label: "University of Washington, About", url: "https://www.washington.edu/about/" },
  },
};

// The city around each school. Source: Store norske leksikon, checked 03.11.2026.
export type City = { name: string; population: number; popYear: number; popNote?: string; where: string; facts: string[]; source: Source };

export const CITIES: Record<string, City> = {
  uio: {
    name: "Oslo", population: 728714, popYear: 2026, where: "Norges hovedstad, innerst i Oslofjorden.",
    facts: ["Rundt to tredjedeler av kommunen er skog og mark, som Nordmarka rett nord for byen.", "Gjennomsnittstemperaturen på Blindern er 7 grader over året."],
    source: { label: "Store norske leksikon: Oslo", url: "https://snl.no/Oslo" },
  },
  ntnu: {
    name: "Trondheim", population: 218460, popYear: 2026, where: "Ved utløpet av Nidelva i Trondheimsfjorden.",
    facts: ["Studentersamfundet i Trondhjem fra 1910 er et av de mest aktive studentsamfunnene i Norge.", "Bymarka er et mye brukt friluftsområde like ved sentrum.", "Byen ble etter tradisjonen grunnlagt i 997, og Nidarosdomen ligger midt i sentrum."],
    source: { label: "Store norske leksikon: Trondheim", url: "https://snl.no/Trondheim" },
  },
  uib: {
    name: "Bergen", population: 294860, popYear: 2026, where: "Norges nest største kommune, på Bergenshalvøya på Vestlandet.",
    facts: ["Kalles byen mellom de syv fjell, med Fløyfjellet og Ulriken rett ved sentrum.", "En av de stedene i landet med mest nedbør, rundt 2500 millimeter i året.", "Bryggen var et sentrum for hansahandelen fra rundt 1350 til 1754."],
    source: { label: "Store norske leksikon: Bergen", url: "https://snl.no/Bergen" },
  },
  uit: {
    name: "Tromsø", population: 79943, popYear: 2026, where: "Nord-Norge, med byen på Tromsøya.",
    facts: ["Mørketid om vinteren og midnattssol om sommeren.", "Nordlysobservatoriet ble åpnet her i 1928.", "Tromsø Museum fra 1872 er den eldste vitenskapelige institusjonen i Nord-Norge."],
    source: { label: "Store norske leksikon: Tromsø", url: "https://snl.no/Troms%C3%B8" },
  },
  ucla: {
    name: "Los Angeles", population: 3899000, popYear: 2020, where: "Ved Stillehavet i Sør-California, USAs nest største by.",
    facts: ["Solrikt middelhavsklima: rundt 15 grader i desember og 24 i august.", "Sentrum for den amerikanske film- og underholdningsindustrien."],
    source: { label: "Store norske leksikon: Los Angeles", url: "https://snl.no/Los_Angeles" },
  },
  utexas: {
    name: "Austin", population: 961855, popYear: 2020, popNote: "rundt 2,4 millioner i hele byregionen", where: "Midt i Texas, ved Coloradoelven.",
    facts: ["Hovedstaden i Texas.", "Et levende musikkliv: byen kaller seg «The Live Music Capital of the World».", "Et senter for teknologi, og University of Texas er byens største universitet."],
    source: { label: "Store norske leksikon: Austin", url: "https://snl.no/Austin_-_by_i_Texas,_USA" },
  },
  uw: {
    name: "Seattle", population: 780000, popYear: 2024, popNote: "4,1 millioner i storbyregionen", where: "Nordvest i USA, mellom Puget Sound og Lake Washington.",
    facts: ["Milde, fuktige vintre og varme somre.", "Amazon har hovedkontor i byen, og Microsoft like utenfor.", "Vennskapsby med Bergen, og bydelen Ballard har mange skandinaviske røtter."],
    source: { label: "Store norske leksikon: Seattle", url: "https://snl.no/Seattle_-_by_i_Washington,_USA" },
  },
};

// US universities on Lånekassen's list for the extended tuition grant, 2026-2027.
// Source: Lånekassen, published 03.11.2025.
export const LANEKASSEN_US_LIST = {
  source: { label: "Lånekassen, liste for utvidet stipend 2026–2027", url: "https://lanekassen.no/en-US/presse-og-samfunnskontakt/nyheter/kvalifiseringsliste-2026-2027/" },
  names: [
    "California Institute of Technology", "Carnegie Mellon University", "Columbia University", "Cornell University", "Duke University",
    "Harvard University", "Johns Hopkins University", "Massachusetts Institute of Technology (MIT)", "New York University", "Northwestern University",
    "Princeton University", "Stanford University", "University of California, Berkeley", "University of California, Davis", "University of California, Irvine",
    "University of California, Los Angeles", "University of California, San Diego", "University of California, Santa Barbara", "University of Chicago",
    "University of Illinois at Urbana-Champaign", "University of Maryland, College Park", "University of Michigan – Ann Arbor", "University of Minnesota, Twin Cities",
    "University of North Carolina at Chapel Hill", "University of Pennsylvania", "University of Southern California", "University of Texas at Austin",
    "University of Washington", "University of Wisconsin – Madison", "Vanderbilt University", "Washington University in St. Louis", "Yale University",
  ],
};

// Completion figures: open data from DBH (HK-dir), table 707, cohorts due to finish in 2024 and 2025.
export const DBH_SOURCE = { label: "DBH, gjennomføring og frafall per studieprogram", url: "https://dbh.hkdir.no/tall-og-statistikk" };

// Themes: ways into the catalogue for someone who doesn't know the study names.
// Matched on the start of words in the study's name; lists stay A–Å.
export type Theme = { slug: string; title: string; text: string; words: string[]; not?: string[] };

const TEACHING = ["lærer", "lektor", "grunnskolelærer", "barnehagelærer", "yrkesfaglærer"];

export const THEMES: Theme[] = [
  { slug: "spill", title: "Spill og animasjon", text: "Lag spillene og tegnefilmene du selv ser på.", words: ["animasjon", "spill"] },
  { slug: "film", title: "Film og scene", text: "Foran eller bak kamera, på scenen eller i lydstudioet.", words: ["film", "dokumentar", "skuespill", "teater", "musikkproduksjon"], not: TEACHING },
  { slug: "framtid", title: "Teknologi fra framtiden", text: "Roboter, kunstig intelligens, kvantefysikk og verdensrommet.", words: ["robotikk", "kunstig", "kvanteteknologi", "romfysikk", "cybersikkerhet", "kybernetikk", "flyingeniør"] },
  { slug: "ute", title: "Jobb ute i naturen", text: "Friluftsliv, skog, fjell og forvaltning av naturen.", words: ["friluftsliv", "naturforvaltning", "naturguiding", "naturveiledning", "naturressurser", "utmarksforvaltning", "skogfag", "geologi"], not: TEACHING },
  { slug: "hav", title: "Livet på havet", text: "Skip, oppdrett og alt som skjer under overflaten.", words: ["nautikk", "marin", "biomarin", "skipsfart", "skipsingeniør", "havbruk", "oseanografi"] },
  { slug: "dyr", title: "Jobb med dyr", text: "Fra dyrepleier og veterinær til fiskehelse.", words: ["dyrepleie", "veterinær", "husdyr", "fiskehelse", "akvakultur", "jakt"] },
  { slug: "beredskap", title: "Når noe går galt", text: "Ambulanse, politi og samfunnets beredskap.", words: ["paramedisin", "politiutdanning", "samfunnssikkerhet", "kriminologi"] },
  { slug: "sport", title: "Sport som jobb", text: "Trener, idrettsforsker eller leder i idretten.", words: ["idrett", "trenerrollen", "trening"], not: [...TEACHING, "kroppsøving"] },
  { slug: "design", title: "Design og arkitektur", text: "Form ting, bygg og skjermer folk bruker hver dag.", words: ["design", "arkitektur", "landskapsarkitektur", "mediedesign", "interaksjonsdesign", "mote"], not: [...TEACHING, "informatikk", "ingeniør", "dentale", "elektronisk"] },
  { slug: "mat", title: "Mat og reiseliv", text: "Ernæring, matvitenskap, hotell og reiser.", words: ["ernæring", "matvitenskap", "hotelledelse", "reiseliv"], not: TEACHING },
];

export function inTheme(name: string, t: Theme) {
  const words = name.toLowerCase().split(/[^a-zæøå]+/);
  return words.some((w) => t.words.some((k) => w.startsWith(k))) && !words.some((w) => t.not?.includes(w));
}

export const CUTOFF_SOURCE = { label: "Samordna opptak, studieoversikten", url: "https://sok.samordnaopptak.no/" };
export const STUDENTS_SOURCE = { label: "DBH, registrerte studenter høsten 2025", url: "https://dbh.hkdir.no/tall-og-statistikk" };

/** Change in the first-time quota's cut-off across the years we have, in points. */
export function cutoffTrend(hist?: Program["hist"]) {
  const real = (hist ?? []).filter((h) => h[1]);
  if (real.length < 2) return null;
  const [from, to] = [real[0], real[real.length - 1]];
  return { from: from[0], to: to[0], change: Math.round((to[1]! - from[1]!) * 10) / 10 };
}

// Schools people know by name, but which aren't in Samordna opptak's overview.
export const OUTSIDE_SO: Record<string, string> = {
  bi: "Handelshøyskolen BI", kristiania: "Høyskolen Kristiania", westerdals: "Høyskolen Kristiania", noroff: "Noroff",
  khio: "Kunsthøgskolen i Oslo", nmh: "Norges musikkhøgskole", filmskolen: "Den norske filmskolen",
  folkehøgskole: "Folkehøgskoler", folkehøyskole: "Folkehøgskoler",
};

// Ways people say a school's name, beyond the short name Samordna uses.
export const SCHOOL_ALIASES: Record<string, string[]> = {
  uio: ["blindern"], ntnu: ["gløshaugen", "dragvoll"], nih: ["idrettshøgskolen", "idrettshøyskolen"], nhh: ["handelshøyskolen"],
  phs: ["politihøgskolen", "politihøyskolen"], hio: ["hiof"], him: ["molde"], "sa-sh": ["samisk"], oslomet: ["hioa", "oslomet"],
  nmbu: ["ås"], uit: ["tromsø"],
};

export const APPLICANTS_SOURCE = { label: "Samordna opptak og HK-dir, søker- og tilbudstall", url: "https://hkdir.no/sokertall-fra-samordna-opptak-til-nedlasting" };

/** First-choice applicants per place in the newest year, with one decimal. */
export function firstPerPlace(apps?: Program["apps"]) {
  const last = apps?.[apps.length - 1];
  return last?.[2] && last[3] ? Math.round((last[2] / last[3]) * 10) / 10 : undefined;
}

// Schools outside Samordna opptak, which people apply to directly.
export const DIRECT_SCHOOLS: { name: string; url: string; text: string }[] = [
  { name: "Handelshøyskolen BI", url: "https://www.bi.no/", text: "Økonomi, ledelse og markedsføring." },
  { name: "Høyskolen Kristiania", url: "https://www.kristiania.no/", text: "Blant annet helse, kreative fag, teknologi og ledelse." },
  { name: "Noroff", url: "https://www.noroff.no/", text: "Teknologi, spill, film og kreative fag." },
  { name: "Kunsthøgskolen i Oslo", url: "https://khio.no/", text: "Kunst, design, teater, dans og opera." },
  { name: "Norges musikkhøgskole", url: "https://nmh.no/", text: "Utøvende musikk og musikkfag." },
  { name: "Bergen Arkitekthøgskole", url: "https://bas.org/", text: "Arkitektur." },
];
