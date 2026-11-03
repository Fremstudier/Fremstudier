// PILOT: ekte skoler og studier. Hver opplysning har kilde og kontrolldato.
// Mangler en opplysning kilde, står den som null og vises som "ikke kontrollert".
// Flyttes til catalog-schemaet i databasen når den kobles på.

export const FIELDS = [
  "Helse",
  "Jus",
  "Samfunn og psykologi",
  "Teknologi og data",
  "Økonomi og ledelse",
  "Ingeniørfag",
  "Naturvitenskap",
  "Kunst, språk og media",
  "Idrett og trening",
] as const;
export type Field = (typeof FIELDS)[number];

export type Country = "Norge" | "USA";
export type Photo = { src: string; width: number; height: number; alt: string; artist: string; license: string; licenseUrl: string; page: string };
export type Source = { label: string; url: string };

export type University = {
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
  /** Samordna opptak: study code and requirement code. */
  soCode?: string;
  reqCode?: string;
  /** Needs Matematikk R1 (or S1 + S2). */
  math: boolean;
  /** Subject requirements beyond R1 that the check cannot read from a grade. */
  subjects?: string[];
  /** Cut-off 2025, førstegangsvitnemålskvoten. 0 means every qualified applicant got an offer. */
  points?: number;
  /** Cut-off 2025, ordinær kvote (konkurransepoeng). */
  pointsOrd?: number;
  places?: number;
  /** Overrides the university's tuition when the school charges by college. */
  tuition?: number | null;
  tuitionNote?: string;
  careers: string[];
  desc: string;
};

const SO_SEARCH = "https://sok.samordnaopptak.no/#/admissions/18";
const NO_CHECKED = "03.11.2026";

export const UNIVERSITIES: University[] = [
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
const SYK_DESC = "Sykepleiefag, medisin og praksis i helsetjenesten. Gir autorisasjon som sykepleier.";
const SYK_CAREERS = ["Sykepleier", "Helsesykepleier etter videreutdanning", "Leder i helsetjenesten"];
const ECON_DESC = "Hvordan markeder, bedrifter og land tar valg om penger og ressurser.";
const ECON_CAREERS = ["Økonom", "Analytiker", "Rådgiver"];

export const PROGRAMS: Program[] = [
  { id: "uio-psykologi", name: "Psykologi", deg: "Bachelor", yrs: 3, field: "Samfunn og psykologi", uni: "uio", url: "https://www.uio.no/studier/program/psykologi/", soCode: "185876", reqCode: "GENS", math: false, points: 50, pointsOrd: 57.5, places: 174, careers: PSY_CAREERS, desc: PSY_DESC },
  { id: "uio-informatikk", name: "Informatikk: programmering og systemarkitektur", deg: "Bachelor", yrs: 3, field: "Teknologi og data", uni: "uio", url: "https://www.uio.no/studier/program/informatikk-programmering/", soCode: "185829", reqCode: "MATRS", math: true, points: 33.1, pointsOrd: 52.5, places: 250, careers: INF_CAREERS, desc: INF_DESC },
  { id: "uio-jus", name: "Rettsvitenskap (jus)", deg: "Master", yrs: 5, field: "Jus", uni: "uio", url: "https://www.uio.no/studier/program/jus/", soCode: "185724", reqCode: "GENS", math: false, points: 56.3, pointsOrd: 64.6, places: 230, careers: ["Advokat", "Dommer", "Jurist i offentlig sektor"], desc: "Lover, rettssystemet og hvordan juridiske spørsmål løses. Femårig master som gir tittelen master i rettsvitenskap." },
  { id: "ntnu-psykologi", name: "Psykologi", deg: "Bachelor", yrs: 3, field: "Samfunn og psykologi", uni: "ntnu", url: "https://www.ntnu.no/studier/bpsy", soCode: "194876", reqCode: "GENS", math: false, points: 51.1, pointsOrd: 54.4, places: 170, careers: PSY_CAREERS, desc: PSY_DESC },
  { id: "ntnu-informatikk", name: "Informatikk", deg: "Bachelor", yrs: 3, field: "Teknologi og data", uni: "ntnu", url: "https://www.ntnu.no/studier/bit", soCode: "194395", reqCode: "MATRS", math: true, points: 46.7, pointsOrd: 51.5, places: 150, careers: INF_CAREERS, desc: INF_DESC },
  { id: "ntnu-sykepleie", name: "Sykepleie", deg: "Bachelor", yrs: 3, field: "Helse", uni: "ntnu", url: "https://www.ntnu.no/studier/bspl", soCode: "194055", reqCode: "GENS", math: false, points: 49, pointsOrd: 52.7, places: 250, careers: SYK_CAREERS, desc: SYK_DESC },
  { id: "uib-psykologi", name: "Generell psykologi", deg: "Bachelor", yrs: 3, field: "Samfunn og psykologi", uni: "uib", url: "https://www4.uib.no/program/generell-psykologi-bachelor", soCode: "184876", reqCode: "GENS", math: false, points: 52.1, pointsOrd: 56.9, places: 60, careers: PSY_CAREERS, desc: PSY_DESC },
  { id: "uib-ki", name: "Kunstig intelligens", deg: "Bachelor", yrs: 3, field: "Teknologi og data", uni: "uib", url: "https://www4.uib.no/program/kunstig-intelligens-bachelor", soCode: "184832", reqCode: "MATRS", math: true, points: 44.8, pointsOrd: 53.2, places: 38, careers: ["Utvikler innen kunstig intelligens", "Dataanalytiker", "Forsker"], desc: "Maskinlæring, programmering og matematikken bak kunstig intelligens." },
  { id: "uib-medisin", name: "Medisin", deg: "Profesjonsstudium", yrs: 6, field: "Helse", uni: "uib", url: "https://www4.uib.no/program/medisin-profesjon-6-ar", soCode: "184740", reqCode: "MEROD", math: true, subjects: ["Fysikk 1", "Kjemi 1 og 2"], points: 58.4, pointsOrd: 67.2, places: 165, careers: ["Lege", "Forsker", "Spesialist etter videreutdanning"], desc: "Seksårig profesjonsstudium som gir autorisasjon som lege." },
  { id: "uit-psykologi", name: "Psykologi", deg: "Bachelor", yrs: 3, field: "Samfunn og psykologi", uni: "uit", url: "https://uit.no/utdanning/program?p_document_id=279743", soCode: "186876", reqCode: "GENS", math: false, points: 44.3, pointsOrd: 46.8, places: 55, careers: PSY_CAREERS, desc: PSY_DESC },
  { id: "uit-informatikk", name: "Informatikk", deg: "Bachelor", yrs: 3, field: "Teknologi og data", uni: "uit", url: "https://uit.no/utdanning/program?p_document_id=279505", soCode: "186395", reqCode: "MATRS", math: true, points: 0, pointsOrd: 0, places: 50, careers: INF_CAREERS, desc: INF_DESC },
  { id: "uit-sykepleie", name: "Sykepleie", deg: "Bachelor", yrs: 3, field: "Helse", uni: "uit", url: "https://uit.no/utdanning/program/661259/sykepleie_-_bachelor", soCode: "186050", reqCode: "GENS", math: false, points: 48.1, pointsOrd: 53.9, places: 145, careers: SYK_CAREERS, desc: SYK_DESC },

  { id: "ucla-psychology", name: "Psychology", deg: "Bachelor", yrs: 4, field: "Samfunn og psykologi", uni: "ucla", url: "https://admission.ucla.edu/", math: false, careers: PSY_CAREERS, desc: PSY_DESC.split(".")[0] + "." },
  { id: "ucla-cs", name: "Computer Science", deg: "Bachelor", yrs: 4, field: "Teknologi og data", uni: "ucla", url: "https://admission.ucla.edu/", math: false, careers: INF_CAREERS, desc: INF_DESC },
  { id: "ucla-economics", name: "Economics", deg: "Bachelor", yrs: 4, field: "Økonomi og ledelse", uni: "ucla", url: "https://admission.ucla.edu/", math: false, careers: ECON_CAREERS, desc: ECON_DESC },
  { id: "utexas-psychology", name: "Psychology", deg: "Bachelor", yrs: 4, field: "Samfunn og psykologi", uni: "utexas", url: "https://admissions.utexas.edu/info-for/international-students/", math: false, tuition: 42554, tuitionNote: "College of Liberal Arts, 2026–2027.", careers: PSY_CAREERS, desc: PSY_DESC.split(".")[0] + "." },
  { id: "utexas-cs", name: "Computer Science", deg: "Bachelor", yrs: 4, field: "Teknologi og data", uni: "utexas", url: "https://admissions.utexas.edu/info-for/international-students/", math: false, careers: INF_CAREERS, desc: INF_DESC },
  { id: "utexas-economics", name: "Economics", deg: "Bachelor", yrs: 4, field: "Økonomi og ledelse", uni: "utexas", url: "https://admissions.utexas.edu/info-for/international-students/", math: false, tuition: 42554, tuitionNote: "College of Liberal Arts, 2026–2027.", careers: ECON_CAREERS, desc: ECON_DESC },
  { id: "uw-psychology", name: "Psychology", deg: "Bachelor", yrs: 4, field: "Samfunn og psykologi", uni: "uw", url: "https://admit.washington.edu/", math: false, careers: PSY_CAREERS, desc: PSY_DESC.split(".")[0] + "." },
  { id: "uw-cs", name: "Computer Science", deg: "Bachelor", yrs: 4, field: "Teknologi og data", uni: "uw", url: "https://admit.washington.edu/", math: false, careers: INF_CAREERS, desc: INF_DESC },
  { id: "uw-economics", name: "Economics", deg: "Bachelor", yrs: 4, field: "Økonomi og ledelse", uni: "uw", url: "https://admit.washington.edu/", math: false, careers: ECON_CAREERS, desc: ECON_DESC },
];

export const uniById = (id: string) => UNIVERSITIES.find((u) => u.id === id)!;
export const programById = (id: string) => PROGRAMS.find((p) => p.id === id)!;

/** Fields that have at least one study in the pilot. */
export const ACTIVE_FIELDS = FIELDS.filter((f) => PROGRAMS.some((p) => p.field === f));

// Karaktersjekk: veiledning, ikke opptaksvedtak. Tre tilstander per krav.
export type ReqState = "met" | "unmet" | "unk";
export type Requirement = { what: string; state: ReqState; detail: string };

export const fmtUsd = (n: number) => n.toLocaleString("nb-NO") + " USD";
export const fmtNok = (n: number) => Math.round(n).toLocaleString("nb-NO") + " kr";
export const fmtGrade = (n: number) => String(n).replace(".", ",");

/** Tuition for a study: the study's own figure wins over the school's. */
export function tuitionOf(p: Program) {
  const u = uniById(p.uni);
  return p.tuition !== undefined ? { amount: p.tuition, note: p.tuitionNote } : { amount: u.tuition, note: u.tuitionNote };
}

/** Short price line for lists and facts. */
export function priceOf(p: Program) {
  const u = uniById(p.uni);
  if (u.country === "Norge") return u.semesterFee === null ? "Ingen skolepenger" : `${fmtNok(u.semesterFee)} i semesteravgift`;
  const t = tuitionOf(p);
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

export function requirements(p: Program, input: GradeInput | null, hasR1: boolean, extra = 0): Requirement[] {
  const u = uniById(p.uni);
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
          ? { what: "Skolepoeng", state: "met", detail: `Du har ${fmtGrade(have)} poeng${how}. I 2025 fikk alle kvalifiserte søkere tilbud.` }
          : { what: "Skolepoeng", state: have >= need ? "met" : "unmet", detail: `Du har ${fmtGrade(have)} poeng${how}. Poenggrensen i 2025 var ${fmtGrade(need)} for førstegangsvitnemål.` },
      );
    }
    r.push({ what: "Generell studiekompetanse", state: "unk", detail: "Sjekkes av Samordna opptak når du søker." });
  } else {
    r.push({ what: "Karakterer fra videregående", state: "unk", detail: "Ingen fast snittgrense. Skolen vurderer hele søknaden: karakterer, essay og aktiviteter." });
  }
  if (p.math) {
    r.push(
      hasR1
        ? { what: "Matematikk R1 (eller S1 og S2)", state: "met", detail: "Faget er lagt inn i profilen din." }
        : { what: "Matematikk R1 (eller S1 og S2)", state: "unmet", detail: "Faget mangler i profilen din. Legg det inn hvis du har det." },
    );
  }
  for (const s of p.subjects ?? []) r.push({ what: s, state: "unk", detail: "Sjekk at faget står på vitnemålet ditt." });
  if (u.english) r.push({ what: "Engelsktest", state: "unk", detail: u.english });
  return r;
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

// Which placeholder vignette illustrates each field.
export const FIELD_ART: Record<Field, "books" | "clock" | "bag" | "globe"> = {
  "Helse": "books",
  "Jus": "books",
  "Samfunn og psykologi": "books",
  "Teknologi og data": "globe",
  "Økonomi og ledelse": "bag",
  "Ingeniørfag": "clock",
  "Naturvitenskap": "globe",
  "Kunst, språk og media": "bag",
  "Idrett og trening": "clock",
};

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
