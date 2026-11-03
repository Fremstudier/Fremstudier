// EKSEMPELDATA: fiktive skoler og studier fra prototypen. Byttes ut med
// verifiserte data fra piloten (catalog-schemaet i databasen).

export const FIELDS = [
  "Ingeniørfag",
  "Økonomi og ledelse",
  "Naturvitenskap",
  "Helse",
  "Samfunn og psykologi",
  "Kunst, språk og media",
  "Idrett og trening",
  "Teknologi og data",
] as const;

export type Country = "Norge" | "USA";

export type University = {
  id: string;
  name: string;
  country: Country;
  city: string;
  students: number;
  /** Tuition per year in USD (0 at Norwegian public universities). */
  tuition: number;
  /** Semester fee in NOK (Norwegian schools). */
  semesterFee?: number;
  deadline: string;
  src: string;
  lang: string;
  type: "Privat" | "Offentlig";
  sport: string[];
};

export type Program = {
  id: string;
  name: string;
  deg: string;
  yrs: number;
  field: (typeof FIELDS)[number];
  uni: string;
  /** US schools: minimum grade average. */
  gpa?: number;
  /** Norwegian schools: last year's admission points (karakterpoeng, ordinary quota). */
  points?: number;
  math: boolean;
  careers: string[];
  desc: string;
};

export const UNIVERSITIES: University[] = [
  { id: "northvale", name: "Northvale University", country: "USA", city: "Boston, Massachusetts", students: 12400, tuition: 52000, deadline: "1. jan.", src: "northvale.example", lang: "IELTS 7,0 eller TOEFL 100", type: "Privat", sport: ["Svømming", "Fotball"] },
  { id: "lakeshore", name: "Lakeshore College", country: "USA", city: "Chicago, Illinois", students: 6100, tuition: 38500, deadline: "15. jan.", src: "lakeshore.example", lang: "IELTS 6,5 eller TOEFL 90", type: "Privat", sport: ["Basketball", "Friidrett"] },
  { id: "pacificridge", name: "Pacific Ridge University", country: "USA", city: "Portland, Oregon", students: 21800, tuition: 29800, deadline: "1. des.", src: "pacificridge.example", lang: "IELTS 6,5 eller TOEFL 85", type: "Offentlig", sport: ["Friidrett", "Golf", "Fotball"] },
  { id: "redstone", name: "Redstone State", country: "USA", city: "Austin, Texas", students: 38200, tuition: 24300, deadline: "1. des.", src: "redstone.example", lang: "IELTS 6,0 eller TOEFL 80", type: "Offentlig", sport: ["Fotball", "Tennis", "Svømming"] },
  { id: "harborpoint", name: "Harbor Point College", country: "USA", city: "Charleston, South Carolina", students: 3900, tuition: 34100, deadline: "1. feb.", src: "harborpoint.example", lang: "IELTS 6,5 eller TOEFL 88", type: "Privat", sport: ["Seiling", "Tennis"] },
  { id: "fjordvik", name: "Fjordvik universitet", country: "Norge", city: "Bergen", students: 17800, tuition: 0, semesterFee: 740, deadline: "15. apr.", src: "fjordvik.example", lang: "", type: "Offentlig", sport: [] },
  { id: "nordlys", name: "Nordlys universitet", country: "Norge", city: "Tromsø", students: 9200, tuition: 0, semesterFee: 690, deadline: "15. apr.", src: "nordlys.example", lang: "", type: "Offentlig", sport: [] },
  { id: "elvebyen", name: "Elvebyen universitet", country: "Norge", city: "Trondheim", students: 24100, tuition: 0, semesterFee: 820, deadline: "15. apr.", src: "elvebyen.example", lang: "", type: "Offentlig", sport: [] },
  { id: "aldervalley", name: "Alder Valley University", country: "USA", city: "Denver, Colorado", students: 15600, tuition: 41200, deadline: "5. jan.", src: "aldervalley.example", lang: "IELTS 7,0 eller TOEFL 95", type: "Privat", sport: ["Langrenn", "Alpint", "Friidrett"] },
];

export const PROGRAMS: Program[] = [
  { id: "maskin", name: "Maskiningeniør", deg: "Bachelor", yrs: 4, field: "Ingeniørfag", uni: "northvale", gpa: 4.8, math: true, careers: ["Produktutvikler", "Prosjektingeniør", "Energirådgiver"], desc: "Mekanikk, materialer og konstruksjon, med et obligatorisk praksissemester." },
  { id: "finans", name: "Økonomi og finans", deg: "Bachelor", yrs: 4, field: "Økonomi og ledelse", uni: "northvale", gpa: 4.9, math: true, careers: ["Analytiker", "Rådgiver", "Gründer"], desc: "Investering, regnskap og markeder. Tett samarbeid med lokale selskaper." },
  { id: "psyk", name: "Psykologi", deg: "Bachelor", yrs: 4, field: "Samfunn og psykologi", uni: "lakeshore", gpa: 4.2, math: false, careers: ["Rådgiver", "Forsker", "Personalansvarlig"], desc: "Brede grunnkurs og egne forskningsprosjekter fra andre år." },
  { id: "skriving", name: "Kreativ skriving", deg: "Bachelor", yrs: 4, field: "Kunst, språk og media", uni: "lakeshore", gpa: 4.0, math: false, careers: ["Forfatter", "Redaktør", "Innholdsprodusent"], desc: "Små seminarer og veiledning av publiserte forfattere." },
  { id: "bio", name: "Biologi", deg: "Bachelor", yrs: 4, field: "Naturvitenskap", uni: "pacificridge", gpa: 4.0, math: true, careers: ["Forsker", "Naturforvalter", "Laboratoriesjef"], desc: "Feltarbeid i skog og kyst, og laboratoriekurs fra første år." },
  { id: "miljo", name: "Miljøvitenskap", deg: "Bachelor", yrs: 4, field: "Naturvitenskap", uni: "pacificridge", gpa: 4.0, math: false, careers: ["Miljørådgiver", "Analytiker", "Prosjektleder"], desc: "Klima, ressursforvaltning og politikk i samme studium." },
  { id: "arkitektur", name: "Arkitektur", deg: "Bachelor", yrs: 5, field: "Kunst, språk og media", uni: "pacificridge", gpa: 4.3, math: true, careers: ["Arkitekt", "Byplanlegger", "Designer"], desc: "Femårig profesjonsstudium med studio hver dag og portefølje ved søknad." },
  { id: "sport", name: "Sportsvitenskap", deg: "Bachelor", yrs: 4, field: "Idrett og trening", uni: "redstone", gpa: 3.8, math: false, careers: ["Trener", "Fysiolog", "Idrettsleder"], desc: "Treningsfysiologi og coaching. Mulig å kombinere med lagidrett." },
  { id: "info", name: "Informatikk", deg: "Bachelor", yrs: 4, field: "Teknologi og data", uni: "redstone", gpa: 3.9, math: true, careers: ["Utvikler", "Dataanalytiker", "Produktleder"], desc: "Programmering, algoritmer og systemer, med valgfri spesialisering." },
  { id: "journal", name: "Journalistikk", deg: "Bachelor", yrs: 4, field: "Kunst, språk og media", uni: "redstone", gpa: 3.8, math: false, careers: ["Journalist", "Redaktør", "Produsent"], desc: "Praksis i studentavisen og lokale redaksjoner fra første semester." },
  { id: "marin", name: "Marinbiologi", deg: "Bachelor", yrs: 4, field: "Naturvitenskap", uni: "harborpoint", gpa: 4.4, math: false, careers: ["Marinbiolog", "Havforsker", "Akvakulturleder"], desc: "Feltstasjon ved kysten og tidlig forskningsdeltakelse." },
  { id: "bba", name: "Forretningsadministrasjon", deg: "Bachelor", yrs: 4, field: "Økonomi og ledelse", uni: "harborpoint", gpa: 4.4, math: false, careers: ["Leder", "Konsulent", "Markedssjef"], desc: "Ledelse, økonomi og entreprenørskap i små klasser." },
  { id: "fysikk", name: "Fysikk", deg: "Bachelor", yrs: 4, field: "Naturvitenskap", uni: "aldervalley", gpa: 4.6, math: true, careers: ["Forsker", "Dataanalytiker", "Ingeniør"], desc: "Teori og eksperimenter, med tilgang til fjellobservatorium." },
  { id: "energi", name: "Sivilingeniør, energi og miljø", deg: "Master", yrs: 5, field: "Ingeniørfag", uni: "elvebyen", points: 52.4, math: true, careers: ["Energiingeniør", "Rådgiver", "Forsker"], desc: "Femårig integrert master med fornybar energi og prosjektarbeid med industrien." },
  { id: "info-no", name: "Informatikk", deg: "Bachelor", yrs: 3, field: "Teknologi og data", uni: "elvebyen", points: 50.1, math: true, careers: ["Utvikler", "Dataanalytiker", "IT-konsulent"], desc: "Programmering, algoritmer og systemutvikling, med mulighet for utveksling." },
  { id: "psyk-no", name: "Psykologi", deg: "Bachelor", yrs: 3, field: "Samfunn og psykologi", uni: "fjordvik", points: 48.6, math: false, careers: ["Rådgiver", "Forsker", "HR-medarbeider"], desc: "Grunnleggende psykologi og metode, og veien videre mot profesjonsstudiet." },
  { id: "idrett-no", name: "Idrettsvitenskap", deg: "Bachelor", yrs: 3, field: "Idrett og trening", uni: "fjordvik", points: 45.2, math: false, careers: ["Trener", "Lærer", "Idrettskonsulent"], desc: "Treningslære, fysiologi og coaching, med praksis i klubber." },
  { id: "marin-no", name: "Marinbiologi", deg: "Bachelor", yrs: 3, field: "Naturvitenskap", uni: "nordlys", points: 41.8, math: false, careers: ["Havforsker", "Fiskeriforvalter", "Akvakulturleder"], desc: "Arktisk havbiologi med tokt og feltarbeid langs kysten." },
  { id: "sykepleie-no", name: "Sykepleie", deg: "Bachelor", yrs: 3, field: "Helse", uni: "nordlys", points: 43.5, math: false, careers: ["Sykepleier", "Helsesykepleier", "Leder"], desc: "Klinisk praksis fra første år på sykehus og i kommunen." },
  { id: "sykepleie", name: "Sykepleie", deg: "Bachelor", yrs: 4, field: "Helse", uni: "aldervalley", gpa: 4.5, math: false, careers: ["Sykepleier", "Spesialsykepleier", "Helseleder"], desc: "Klinisk praksis fra andre år og tett samarbeid med universitetssykehuset." },
];

export const uniById = (id: string) => UNIVERSITIES.find((u) => u.id === id)!;
export const programById = (id: string) => PROGRAMS.find((p) => p.id === id)!;

// Karaktersjekk: veiledning, ikke opptaksvedtak. Tre tilstander per krav.
export type ReqState = "met" | "unmet" | "unk";
export type Requirement = { what: string; state: ReqState; detail: string; src: string };

export const VERIFIED = "12.09.2026";

const MONTHS = ["aug", "sep", "okt", "nov", "des", "jan", "feb", "mar", "apr", "mai", "jun", "jul"];
// Deadlines are day + month in the application cycle, which runs from autumn.
export function deadlineOrder(deadline: string) {
  const [day, month] = deadline.replace(/\./g, "").split(" ");
  return MONTHS.indexOf(month) * 100 + Number(day);
}

export const fmtUsd = (n: number) => n.toLocaleString("nb-NO") + " USD";

export const fmtGrade = (n: number) => String(n).replace(".", ",");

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
  const r: Omit<Requirement, "src">[] = [];
  if (u.country === "Norge") {
    const need = p.points ?? 0;
    if (input === null) {
      r.push({ what: "Skolepoeng", state: "unk", detail: "Skriv inn snittet ditt (1,0–6,0) eller poengene dine." });
    } else {
      const have = pointsFrom(input, extra);
      const how = input.kind === "snitt" ? ` (snitt ${fmtGrade(input.value)} × 10${extra ? ` + ${fmtGrade(extra)} realfags- og språkpoeng` : ""})` : "";
      r.push({ what: "Skolepoeng", state: have >= need ? "met" : "unmet", detail: `Du har ${fmtGrade(have)} poeng${how}. Poenggrensen i fjor var ${fmtGrade(need)}.` });
    }
    r.push({ what: "Generell studiekompetanse", state: "unk", detail: "Sjekkes av Samordna opptak når du søker." });
  } else {
    const need = p.gpa ?? 0;
    r.push(
      input === null
        ? { what: "Karaktersnitt fra videregående", state: "unk", detail: "Skriv inn snittet ditt mellom 1,0 og 6,0." }
        : input.kind === "poeng"
          ? { what: "Karaktersnitt fra videregående", state: "unk", detail: "Amerikanske skoler ser på snittet, ikke poeng. Skriv inn snittet (1,0–6,0)." }
          : { what: "Karaktersnitt fra videregående", state: input.value >= need ? "met" : "unmet", detail: `Du har ${fmtGrade(input.value)}, og kravet er ${fmtGrade(need)}.` },
    );
  }
  if (p.math) {
    r.push(
      hasR1
        ? { what: "Matematikk R1 eller tilsvarende", state: "met", detail: "Faget er lagt inn i profilen din." }
        : { what: "Matematikk R1 eller tilsvarende", state: "unmet", detail: "Faget mangler i profilen din. Legg det inn hvis du har det." },
    );
  }
  if (u.country === "USA") r.push({ what: `Språktest (${u.lang})`, state: "unk", detail: "Dokumenteres separat hos universitetet." });
  return r.map((x) => ({ ...x, src: u.src }));
}

// LÅNEKASSEN: real rates, not example data. Each figure carries its source and
// the date we checked it. Update every study year.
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

export const fmtNok = (n: number) => Math.round(n).toLocaleString("nb-NO") + " kr";

export const FAQ: [string, string][] = [
  ["Koster Frem noe for meg?", "Nei. Frem er gratis for deg som elev og forelder. Skolene betaler for tjenestene sine."],
  ["Hvordan tjener Frem penger?", "Skoler kan betale for egne verktøy og for merkede plasser. Betalt synlighet kan aldri endre rekkefølgen i søk og lister, og den er alltid merket."],
  ["Hvor kommer opplysningene fra?", "Fra skolenes egne sider. Hver opplysning viser kilden og datoen vi sist kontrollerte den. Er den gammel, sier vi det."],
  ["Gir karaktersjekken meg plass?", "Den viser om du oppfyller kravene slik de står hos skolen. Skolen avgjør selv hvem som får plass."],
  ["Hva gjør dere med mine data?", "Så lite som mulig. Du trenger ikke logge inn for å utforske. Vi selger aldri personopplysninger, og for deg under 18 gjelder egne regler for samtykke."],
];

// Samordna opptak: real rules, not example data.
export const OPPTAK = {
  checked: "03.11.2026",
  note: "Fra opptaket til studieåret 2028–2029 halveres realfagspoengene til maks 2, og språkpoeng fjernes.",
  sources: {
    points: "https://utdanning.no/tema/soknad_og_opptak/slik_beregner_du_poeng",
    newRules: "https://www.regjeringen.no/no/aktuelt/slik-blir-de-nye-reglene-for-opptak-til-hoyere-utdanning/id3118553/",
  },
};

// Why this study, in Frem's own words (example data, from the schools' pages).
export const WHY: Record<string, string> = {
  maskin: "Du lærer å bygge ting som virker, og får praksis hos selskaper mens du studerer.",
  finans: "Ekte case fra første år, i en av USAs største finansbyer.",
  psyk: "Egne forskningsprosjekter tidlig, og lærere som kjenner deg ved navn.",
  skriving: "Små seminarer der du får tilbakemelding fra forfattere som selv er utgitt.",
  bio: "Feltarbeid ute og lab inne. Du er med på ekte forskning før du er ferdig.",
  miljo: "Klima og ressursforvaltning på en av USAs mest miljøbevisste kyster.",
  arkitektur: "Studio hver dag, og en portefølje som åpner dører i hele verden.",
  sport: "Treningsfysiologi og coaching på en skole der idretten fyller tribunene.",
  info: "Programmering og systemer i et av landets største datamiljøer.",
  journal: "Studentavisen fra første semester, og et stort utvalg arbeidsprøver når du er ferdig.",
  marin: "Du studerer havet med havet utenfor døren.",
  bba: "Små klasser og tett kontakt med næringslivet i byen.",
  fysikk: "Eksperimenter i fjellet og tilgang til et eget observatorium.",
  sykepleie: "Klinisk praksis fra andre år på et stort universitetssykehus.",
  energi: "Du jobber med fremtidens energi sammen med industrien fra første år.",
  "info-no": "Et av landets sterkeste miljøer for programmering, med utveksling som mulighet.",
  "psyk-no": "Grunnmuren i psykologi, og første steg hvis du vil bli psykolog.",
  "idrett-no": "Treningslære og coaching med praksis i klubber i hele byen.",
  "marin-no": "Arktisk hav, tokt og feltarbeid. Klasserommet er kysten.",
  "sykepleie-no": "Praksis fra første år, og en jobb du kan få over hele landet.",
};

// Which placeholder vignette illustrates each field.
export const FIELD_ART: Record<(typeof FIELDS)[number], "books" | "clock" | "bag" | "globe"> = {
  "Ingeniørfag": "clock",
  "Økonomi og ledelse": "bag",
  "Naturvitenskap": "globe",
  "Helse": "books",
  "Samfunn og psykologi": "books",
  "Kunst, språk og media": "bag",
  "Idrett og trening": "clock",
  "Teknologi og data": "globe",
};

export const priceLine = (u: University) =>
  u.country === "Norge" ? `${(u.semesterFee ?? 0).toLocaleString("nb-NO")} kr i semesteravgift` : `${fmtUsd(u.tuition)} i året`;
