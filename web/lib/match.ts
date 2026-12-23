// Turns what someone says they like into studies. Runs entirely in the browser:
// free text from teenagers stays on their device. It reads Norwegian with typos,
// compounds and "ikke", and says what it understood and what it did not.
import type { Country, Field } from "./data";
import { subjectOf, type Subject } from "./subjects";

export type StudyRow = {
  id: string; name: string; uni: string; country: Country; field: Field; deg: string; yrs: number; loc: string;
  county?: string; math: boolean; points?: number; done?: number; tags?: string[]; online?: boolean; partTime?: boolean;
};

export type Indexed = StudyRow & { strong: string[]; weak: string[]; subject?: Subject; where: string };

export type Rule = "nomath" | "trade" | "short" | "bachelor" | "long" | "online" | "abroad" | "norway";

export type Wish = {
  key: string; label: string; kind: "like" | "avoid" | "place" | "rule";
  terms?: string[]; fields?: Field[]; weight?: number; rule?: Rule; places?: string[];
  /** The person's own words, which beat the concept's wider terms. */
  exact?: string[];
  /** A named job: the studies that lead straight to it come first. */
  leads?: { words: string[]; not?: string[]; minYrs?: number; tag?: string };
};

export type Concept = { id: string; label: string; say: string[]; find: string[]; fields?: Field[]; skip?: string[] };

// `say` is how people put it, `find` is how studies put it. Both match the start of a
// word; a trailing $ means the whole word, for short words like "mat" and "it".
export const CONCEPTS: Concept[] = [
  { id: "dyr", label: "dyr", say: ["dyr$", "dyrene", "hest", "ri$", "rir$", "ridning", "rideskole", "hund", "katt", "kjæledyr", "kanin", "ku$", "kuer", "sau", "gris", "fugl"], find: ["dyrepleie", "veterinær", "husdyr", "animal", "zoologi", "akvamedisin"], fields: ["Landbruk og fiskeri"] },
  { id: "gard", label: "gård og jordbruk", say: ["gård", "bonde", "jordbruk", "landbruk", "traktor", "åker", "planter", "hage", "blomster", "dyrke"], find: ["agronomi", "landbruk", "jordbruk", "plantevitenskap", "hagebruk", "landskapsingeniør", "husdyr"], fields: ["Landbruk og fiskeri"] },
  { id: "hav", label: "havet og båter", say: ["båt", "seile", "seiling", "sjø", "havet", "hav$", "skip", "kaptein", "sjømann", "fiske", "fisk$", "laks", "oppdrett", "dykk"], find: ["nautikk", "maritim", "marin", "havbruk", "akvakultur", "fiskeri", "skipsfart"], fields: ["Landbruk og fiskeri"] },
  { id: "natur", label: "natur og friluftsliv", say: ["natur", "fjell", "ute$", "utendørs", "friluft", "tur$", "turer", "telt", "ski$", "skiing", "klatr", "jakt", "skog", "sopp", "bær$", "utenfor kontor"], find: ["friluftsliv", "naturguid", "naturforvaltning", "naturveiledning", "utmark", "skogfag", "geologi", "økologi", "jakt"], fields: ["Idrett og friluftsliv", "Landbruk og fiskeri"] },
  { id: "klima", label: "klima og miljø", say: ["klima", "miljø", "bærekraft", "grønn", "fornybar", "solcelle", "vindkraft", "redde verden", "redde planeten"], find: ["klima", "miljø", "energi", "fornybar", "bærekraft", "økologi"] },
  { id: "vaer", label: "vær og verdensrommet", say: ["verdensrommet", "rommet", "rakett", "planet", "stjerne", "astronaut", "nordlys", "vær$", "meteorolog", "romfart"], find: ["romfysikk", "astro", "meteorologi", "geofysikk", "fysikk"], fields: ["Matte og naturfag"] },
  { id: "helse", label: "helse og å hjelpe syke", say: ["sykehus", "syke$", "lege", "sykepleier", "pasient", "ambulanse", "redde liv", "medisin", "kropp", "helse", "operere", "kirurg"], find: ["sykepleie", "medisin", "paramedisin", "ambulanse", "helse", "bioingeniør", "ergoterapi", "fysioterapi", "radiografi"], fields: ["Helse og sosial"] },
  { id: "omsorg", label: "å hjelpe mennesker", say: ["hjelpe", "omsorg", "ta vare på", "støtte", "bry meg", "eldre", "funksjonshem", "rus$", "utsatte"], find: ["sosialt", "sosialfag", "sosionom", "vernepleie", "barnevern", "helse", "ergoterapi", "sykepleie"], fields: ["Helse og sosial"] },
  { id: "psyke", label: "psykologi", say: ["psykologi", "psykisk", "mennesker tenker", "hvorfor folk", "folk tenker", "hjernen", "følelser", "terapi", "samtale"], find: ["psykologi", "psykolog", "psykisk", "terapi", "nevrovitenskap"], fields: ["Samfunn og psykologi"] },
  { id: "barn", label: "barn og unge", say: ["barn$", "barna", "barnehage", "babyer", "unge$", "ungdom", "elever", "lærer", "på skole", "på en skole"], find: ["lærer", "lektor", "barnehage", "barnevern", "pedagogikk", "grunnskole", "spesialpedagogikk", "førskolelærer"], fields: ["Lærer og lektor", "Pedagogikk"] },
  { id: "larebort", label: "å lære bort", say: ["lære bort", "undervise", "forklare ting", "lære andre"], find: ["veiledning", "pedagogikk", "lektor", "lærer"], fields: ["Pedagogikk", "Lærer og lektor"] },
  { id: "sosial", label: "å være med folk", say: ["sosial$", "sosialt$", "være med venner", "med venner", "prate med folk", "snakke med folk", "møte folk", "møte nye", "folk glade"], find: ["sosialt", "reiseliv", "kommunikasjon", "personal", "ungdomsarbeid", "sosionom"], fields: ["Helse og sosial", "Reiseliv"] },
  { id: "debatt", label: "å diskutere", say: ["diskuter", "krangle", "debatt", "argumenter", "overbevise", "prosedere"], find: ["rettsvitenskap", "jus$", "statsvitenskap", "retorikk", "filosofi", "politikk"], fields: ["Jus og politi", "Samfunn og psykologi"] },
  { id: "kreativ", label: "å skape noe", say: ["kreativ", "skape noe", "skapende"], find: ["design", "animasjon", "kunst$", "film", "arkitektur", "spillkunst", "musikkproduksjon"], fields: ["Kunst og musikk"] },
  { id: "sport", label: "idrett og trening", say: ["idrett", "sport", "trening", "trene", "fotball", "håndball", "svømm", "løping", "løpe", "sykling", "gym$", "treningsstudio", "basket", "turn$", "trener", "kampsport", "e-sport"], find: ["idrett", "trening", "trener", "kroppsøving", "fysioterapi", "e-sport", "sport"], fields: ["Idrett og friluftsliv"] },
  { id: "kode", label: "koding og data", say: ["kode", "koding", "programmer", "datamaskin", "pc$", "data$", "nettside", "app$", "apper", "software", "it$", "teknologi", "tech"], find: ["informatikk", "programmering", "data", "datateknologi", "ikt", "informasjonsteknologi", "digital"], fields: ["IT og informatikk"] },
  { id: "ki", label: "kunstig intelligens", say: ["ki$", "ai$", "kunstig intelligens", "chatgpt", "maskinlæring", "robot"], find: ["kunstig", "maskinlæring", "robotikk", "kybernetikk", "datavitenskap"] },
  { id: "hack", label: "datasikkerhet", say: ["hack", "cyber", "datasikkerhet", "sikkerhet på nett"], find: ["cybersikkerhet", "datasikkerhet", "informasjonssikkerhet"] },
  { id: "spill", label: "spill", say: ["gaming", "gamer", "game$", "dataspill", "videospill", "spill$", "spillutvikl", "minecraft", "fortnite", "roblox", "nintendo", "playstation"], find: ["spill", "animasjon", "e-sport"], skip: ["skuespill"] },
  { id: "tegne", label: "tegning og animasjon", say: ["tegn", "male$", "maler", "kunst", "anime", "manga", "tegneserie", "animasjon", "illustr"], find: ["animasjon", "kunst$", "kunstfag", "illustrasjon", "grafisk", "visuell", "tegning"], fields: ["Kunst og musikk"] },
  { id: "design", label: "design", say: ["design", "form$", "interiør", "mote", "klær", "sy$", "sying", "stil$", "sminke", "makeup"], find: ["design", "mote", "interaksjonsdesign", "grafisk"] },
  { id: "bygg", label: "bygg og arkitektur", say: ["hus$", "bygg", "snekker", "arkitekt", "bruer", "tegne hus", "bolig", "by$", "byer"], find: ["arkitektur", "bygg", "byplanlegging", "landskapsarkitektur", "konstruksjon", "eiendom"] },
  { id: "maskin", label: "maskiner og biler", say: ["maskin", "skru", "fikse", "tog$", "bygge ting", "lage ting", "oppfinn"], find: ["maskin", "mekatronikk", "produktutvikling", "flyingeniør"], fields: ["Teknologi og ingeniør"], skip: ["maskinlæring", "datamaskin"] },
  { id: "bil", label: "biler", say: ["bil$", "bilen", "biler", "motor", "mekke", "mekanik"], find: ["bilteknikk", "maskinteknikk", "maskiningeniør", "mekatronikk"], fields: ["Teknologi og ingeniør"] },
  { id: "fly", label: "fly og luftfart", say: ["fly$", "flyet", "flymaskin", "pilot", "drone", "flyvert", "luftfart", "helikopter"], find: ["flyingeniør", "flyteknisk", "droneteknologi", "luftfart"], fields: ["Teknologi og ingeniør"] },
  { id: "hender", label: "praktisk arbeid", say: ["hendene", "håndverk", "praktisk", "snekre", "sløyd", "keramikk", "strikk"], find: ["håndverk", "handverk", "bygghandverk", "yrkesfaglærer", "maskin", "bygg"] },
  { id: "strom", label: "elektronikk", say: ["elektr", "strøm", "kretser", "lodde"], find: ["elektro", "elektronikk", "elkraft", "kommunikasjonsteknologi"] },
  { id: "matte", label: "matematikk", say: ["matte", "matematikk", "tall$", "tallene", "regne", "formler", "statistikk", "algebra", "puslespill", "gåter", "logikk"], find: ["matematikk", "statistikk", "data science", "fysikk", "samfunnsøkonomi"], fields: ["Matte og naturfag"] },
  { id: "fysikk", label: "fysikk", say: ["fysikk", "kvante"], find: ["fysikk", "kvante", "nanoteknologi"] },
  { id: "bio", label: "biologi og kjemi", say: ["biologi", "kjemi", "celler", "dna$", "gener", "lab$", "laboratorium", "eksperiment", "forske", "forsker", "vitenskap"], find: ["biologi", "kjemi", "bioteknologi", "molekylær", "biokjemi", "biovitenskap", "bioingeniør"], fields: ["Matte og naturfag"] },
  { id: "mat", label: "mat", say: ["mat$", "maten", "lage mat", "bake", "baking", "kokk", "restaurant", "kosthold", "ernæring", "sunn"], find: ["ernæring", "matvitenskap", "kosthold", "mat$", "gastronomi", "hotell"] },
  { id: "reise", label: "reising og kultur", say: ["reise", "reiser", "reising", "utland", "andre land", "turisme", "turist", "hotell", "andre kulturer", "kultur"], find: ["reiseliv", "hotell", "internasjonal", "sosialantropologi", "antropologi", "utviklingsstudier"], fields: ["Reiseliv"] },
  { id: "penger", label: "penger og økonomi", say: ["penger", "aksje", "krypto", "tjene godt", "tjene mye", "tjene mest", "tjene bra", "økonomi", "økonom$", "bank", "investere", "investering", "investor", "rik$", "finans", "megler", "meglar", "børs", "trader", "trading", "fond$", "fondet", "fonds", "kapital", "formue", "revisor", "regnskap", "venture", "valuta"], find: ["finans", "siviløkonom", "økonomi og administrasjon", "bedriftsøkonomi", "økonomi", "regnskap", "revisjon", "samfunnsøkonomi"], fields: ["Økonomi og ledelse"] },
  { id: "eiendom", label: "eiendom og bolig", say: ["eiendom", "megler", "meglar", "boligsalg", "selge hus", "selge boliger", "utleie"], find: ["eiendomsmegling", "eiendom"], fields: ["Økonomi og ledelse"] },
  { id: "bedrift", label: "egen bedrift og ledelse", say: ["gründer", "starte bedrift", "egen bedrift", "bedrift", "lede", "leder", "sjef", "salg", "selge", "markedsføring", "reklame", "influenser", "business"], find: ["entreprenørskap", "innovasjon", "ledelse", "markedsføring", "administrasjon", "organisasjon"], fields: ["Økonomi og ledelse"] },
  { id: "lov", label: "jus og rettferdighet", say: ["rettferdig", "jus$", "juss", "lov$", "lover", "advokat", "dommer", "rettighet", "menneskerett"], find: ["rettsvitenskap$", "jus$", "juss$", "menneskerett", "advokat"], fields: ["Jus og politi"] },
  { id: "krim", label: "politi og krim", say: ["politi", "krim", "krimserie", "etterforsk", "detektiv", "forbrytelse", "kriminal", "fengsel"], find: ["politi$", "politiutdanning", "kriminologi", "kriminalomsorg", "toll"], fields: ["Jus og politi"] },
  { id: "forsvar", label: "beredskap og forsvar", say: ["forsvar", "militær", "soldat", "brann", "beredskap", "krise", "redning", "action"], find: ["beredskap", "samfunnssikkerhet", "paramedisin", "krisehåndtering", "forsvar"] },
  { id: "politikk", label: "politikk og samfunn", say: ["politikk", "samfunn", "krig$", "konflikt", "demokrati", "nyheter", "verden henger sammen", "fn$", "bistand", "ulikhet", "feminisme", "likestilling"], find: ["statsvitenskap", "politikk", "internasjonal", "sosiologi", "utviklingsstudier", "samfunnsgeografi", "kjønn", "europastudier"], fields: ["Samfunn og psykologi"] },
  { id: "historie", label: "historie", say: ["historie", "fortiden", "vikinger", "romerriket", "andre verdenskrig", "gamle ting", "arkeolog", "museum"], find: ["historie", "arkeologi", "antikk", "museum", "kulturminne", "kunsthistorie"], fields: ["Historie og religion"] },
  { id: "tro", label: "religion og filosofi", say: ["religion", "tro$", "gud$", "kirke", "filosofi", "meningen med", "etikk", "store spørsmål", "prest"], find: ["religion", "teologi", "filosofi", "etikk", "kristendom", "livssyn"], fields: ["Historie og religion"] },
  { id: "skrive", label: "skriving og bøker", say: ["skrive", "skriver", "bøker", "bok$", "lese$", "leser", "lesing", "forfatter", "dikt", "fantasy", "historier"], find: ["litteratur", "nordisk", "skriv", "journalist", "bibliotek"], fields: ["Språk og litteratur"] },
  { id: "sprak", label: "språk", say: ["språk", "engelsk", "fransk", "spansk", "tysk", "japansk", "kinesisk", "koreansk", "arabisk", "russisk", "italiensk", "oversette", "tolk"], find: ["språk", "engelsk", "fransk", "spansk", "tysk", "japansk", "kinesisk", "arabisk", "russisk", "italiensk", "tolk"], fields: ["Språk og litteratur"] },
  { id: "media", label: "medier og journalistikk", say: ["journalist", "tiktok", "youtube", "podcast", "sosiale medier", "instagram", "innhold", "media", "medier", "kommunikasjon"], find: ["journalist", "media", "kommunikasjon", "medievitenskap", "digital", "pr$"], fields: ["Media og journalistikk"] },
  { id: "film", label: "film og foto", say: ["film", "serie", "serier", "kamera", "foto", "fotografer", "regissør", "video"], find: ["film", "dokumentar", "foto", "tv$", "animasjon"] },
  { id: "musikk", label: "musikk", say: ["musikk", "spille gitar", "gitar", "piano", "synge", "synger", "sang", "band$", "lage beats", "produsere musikk", "dj$"], find: ["musikk", "utøvende", "låtskriving"], fields: ["Kunst og musikk"] },
  { id: "scene", label: "teater og dans", say: ["teater", "skuespill", "scene", "dans$", "danse", "danser", "drama", "opptre", "show"], find: ["teater", "skuespill", "drama", "scenekunst", "dans$"], fields: ["Kunst og musikk"] },
];

const byId = new Map(CONCEPTS.map((c) => [c.id, c]));

export const STOP = new Set(`jeg meg min mitt mine du deg vi oss er var være blir bli ble har hadde å og i på til fra med for om av en et ei den det de som at så men eller også bare veldig mye litt noe noen ting alt alle hva hvordan hvor hvorfor når kan kunne vil ville skal skulle må burde liker like elsker digger syns synes tror vet tenker tenke interessert interessen opptatt god flink best bedre dårlig studere studie studiet studier student jobbe jobb jobben yrke drømmer drøm ønsker ønske gjerne helst kanskje egentlig ganske sånn slik dette denne her der da nå aldri alltid mange fler flere mer mest andre annet annen få gjøre gjør lage holde med ha gå være in the and of nær nærme hjemme hos ved folk mennesker person personer helt vet lyst glad e æ ikkje sjenert alene rolig stille livet lang lenge tar snitt snittet poeng karakterer norge kjempe super sikker usikker trives morsomt gøy kult spennende kjedelig heller mulig tjene tjener inn komme kommer glade hei takk ja nei fritid fritiden tid tiden dag dagen dagene uke helg helgen`.split(" "));

const NOT = /(?<![a-zæøå])(ikke|hater|hate|misliker|avskyr|orker ikke|uten|ingen|slipper|unngå|dårlig i|svak i)\s+([^,.;!?]*?)(?=\s+(?:men|bare|liker|elsker|vil|og jeg|jeg)\b|[,.;!?]|$)/g;

/** The text without the parts that say what someone does not want. */
export const stripNot = (text: string) => ` ${text.toLowerCase()} `.replace(NOT, " ");
export const onlyNot = (text: string) => [...` ${text.toLowerCase()} `.matchAll(NOT)].map((m) => m[2]).join(" ");

const PLACES: { say: string[]; label: string; places: string[] }[] = [
  ...["Oslo", "Bergen", "Trondheim", "Stavanger", "Tromsø", "Kristiansand", "Bodø", "Ålesund", "Lillehammer", "Hamar", "Gjøvik", "Halden", "Harstad", "Narvik", "Volda", "Molde", "Drammen", "Kongsberg", "Porsgrunn", "Haugesund", "Sogndal", "Førde", "Alta", "Elverum", "Ås"].map((c) => ({ say: [c.toLowerCase()], label: c, places: [c] })),
  ...["Akershus", "Østfold", "Buskerud", "Innlandet", "Vestfold", "Telemark", "Agder", "Rogaland", "Vestland", "Trøndelag", "Nordland", "Troms", "Finnmark"].map((c) => ({ say: [c.toLowerCase()], label: c, places: [c] })),
  { say: ["møre"], label: "Møre og Romsdal", places: ["Møre og Romsdal"] },
  { say: ["vestlandet"], label: "Vestlandet", places: ["Rogaland", "Vestland", "Møre og Romsdal"] },
  { say: ["nord-norge", "nordnorge"], label: "Nord-Norge", places: ["Nordland", "Troms", "Finnmark"] },
  { say: ["sørlandet"], label: "Sørlandet", places: ["Agder"] },
  { say: ["østlandet"], label: "Østlandet", places: ["Oslo", "Akershus", "Østfold", "Buskerud", "Innlandet", "Vestfold", "Telemark"] },
];

// Spellings people use that the word lists do not know.
const SPELL: [RegExp, string][] = [
  [/nord[ -]?norge/g, "nord-norge"], [/trondhjem/g, "trondheim"], [/\btrh\b/g, "trondheim"], [/\bikkje\b|\bikke no[ek]n?\b/g, "ikke"],
  [/\bhata\b/g, "hater"], [/\bjus+en\b/g, "jus"], [/\bdata ?ingeniør/g, "ingeniør data"],
];

// What a person means by "not this", when it is something no study is named after.
const DODGE: { say: string[]; label: string; terms: string[] }[] = [
  { say: ["blod", "sprøyte", "nåler", "operasjon"], label: "blod", terms: ["sykepleie", "medisin", "paramedisin", "bioingeniør", "ambulanse", "operasjon", "radiografi", "jordmor", "prehospital", "odontologi", "tannpleie"] },
  { say: ["skjerm", "data$", "pc$", "kontor"], label: "skjerm hele dagen", terms: ["informatikk", "programmering", "data", "datateknologi", "ikt", "regnskap", "informasjonssystemer"] },
];

const RULES: { say: string[]; rule: Rule; label: string }[] = [
  { say: ["skolelei", "lei skole", "lei av skole", "fagskole", "fagbrev"], rule: "trade", label: "praktisk utdanning" },
  { say: ["ett år", "et år", "kort studie", "kort tid", "årsstudium"], rule: "short", label: "kort studium" },
  { say: ["fem år", "5 år", "lang utdanning", "master"], rule: "long", label: "lang utdanning" },
  { say: ["bachelor", "tre år", "3 år"], rule: "bachelor", label: "bachelor" },
  { say: ["hjemmefra", "på nett", "nettstudie", "nettbasert"], rule: "online", label: "på nett" },
];

const words = (s: string) => s.toLowerCase().split(/[^a-zæøå0-9-]+/).filter(Boolean);

const hit = (term: string, list: string[]) => {
  if (term.endsWith("$")) return list.includes(term.slice(0, -1));
  return list.some((w) => w.startsWith(term) || (term.length >= 8 && w.includes(term)));
};

export const said = (term: string, list: string[]) =>
  term.endsWith("$") ? list.includes(term.slice(0, -1)) : list.some((w) => w.startsWith(term));

export function indexRows(rows: StudyRow[]): Indexed[] {
  return rows.map((r) => {
    const subject = subjectOf(r.name);
    return {
      ...r, subject,
      strong: words(`${r.name} ${(r.tags ?? []).join(" ")}`),
      weak: words(`${r.field} ${subject?.jobs.join(" ") ?? ""} ${subject?.hook ?? ""}`),
      where: `${r.loc} ${r.county ?? ""}`.toLowerCase(),
    };
  });
}

function distance(a: string, b: string) {
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = row;
  }
  return prev[b.length];
}

export const near = (a: string, b: string) => {
  const room = a.length >= 10 ? 2 : a.length >= 5 ? 1 : 0;
  return room > 0 && Math.abs(a.length - b.length) <= room && distance(a, b) <= room;
};

const says = (say: string, list: string[], joined: string) =>
  say.includes(" ") ? joined.includes(say) : said(say, list);

const conceptWish = (c: Concept, kind: "like" | "avoid", weight: number): Wish => ({
  key: `${kind}:${c.id}`, label: c.label, kind, terms: c.find, fields: c.fields, weight,
});

const stem = (w: string) => w.replace(/(ene|ane|er|en|et|a|e)$/, "");

/** Reads free text into wishes, and hands back the words it could not place. */
export function readText(text: string, vocab: string[], weight = 2): { wishes: Wish[]; unknown: string[] } {
  const wishes: Wish[] = [];
  const add = (w: Wish) => { if (!wishes.some((x) => x.key === w.key)) wishes.push(w); };
  let rest = SPELL.reduce((t, [from, to]) => t.replace(from, to), ` ${text.toLowerCase()} `);
  if (/(?:liker ikke|hater|orker ikke|lei av|lei) (?:mer |å gå på )?skolen?\b/.test(rest)) {
    add({ key: "rule:trade", label: "praktisk utdanning", kind: "rule", rule: "trade" });
    rest = rest.replace(/(?:liker ikke|hater|orker ikke|lei av|lei) (?:mer |å gå på )?skolen?\b/, " ");
  }

  for (const m of rest.matchAll(NOT)) {
    const list = words(m[2]);
    const joined = list.join(" ");
    const dodge = DODGE.find((d) => d.say.some((s) => said(s, list)));
    if (dodge) { add({ key: `avoid:${dodge.label}`, label: dodge.label, kind: "avoid", terms: dodge.terms }); continue; }
    const found = CONCEPTS.filter((c) => c.say.some((s) => says(s, list, joined)));
    found.forEach((c) => add(c.id === "matte" ? { key: "rule:nomath", label: "ikke matte", kind: "rule", rule: "nomath" } : conceptWish(c, "avoid", weight)));
    if (!found.length) list.filter((w) => !STOP.has(w) && vocab.some((v) => v.startsWith(stem(w)) && stem(w).length > 3)).forEach((w) => add({ key: `avoid:${w}`, label: w, kind: "avoid", terms: [stem(w)] }));
  }
  rest = rest.replace(NOT, " ");

  const list = words(rest);
  const joined = list.join(" ");
  const used = new Set<string>();
  for (const r of RULES) {
    const s = r.say.find((x) => joined.includes(x));
    if (s) { add({ key: `rule:${r.rule}`, label: r.label, kind: "rule", rule: r.rule }); words(s).forEach((w) => used.add(w)); }
  }
  for (const p of PLACES) {
    if (p.say.some((s) => list.includes(s) || list.includes(`${s}s`))) { add({ key: `place:${p.label}`, label: p.label, kind: "place", places: p.places }); p.say.forEach((s) => used.add(s)); }
  }
  for (const c of CONCEPTS) {
    for (const s of c.say) {
      if (!says(s, list, joined)) continue;
      const own = s.includes(" ") ? [] : list.filter((w) => said(s, [w]));
      const had = wishes.find((x) => x.key === `like:${c.id}`);
      const exact = own.map(stem).filter((w) => w.length >= 4);
      if (had) had.exact = [...(had.exact ?? []), ...exact];
      else add({ ...conceptWish(c, "like", weight), exact });
      (s.includes(" ") ? words(s) : own).forEach((w) => used.add(w));
    }
  }

  const unknown: string[] = [];
  const singles = CONCEPTS.flatMap((c) => c.say.filter((s) => !s.includes(" ")).map((s) => [s.replace("$", ""), c] as const));
  for (const w of new Set(list)) {
    if (used.has(w) || STOP.has(w) || w.length < 3 || /^\d/.test(w)) continue;
    const typo = singles.find(([s]) => s[0] === w[0] && (near(w, s)) || s[0] === w[0] && (s.length >= 5 && w.length > s.length && near(w.slice(0, s.length), s)));
    if (typo) { add(conceptWish(typo[1], "like", weight)); continue; }
    const base = stem(w);
    const known = vocab.find((v) => v.startsWith(base.length >= 3 ? base : w)) ?? vocab.find((v) => near(w, v));
    if (known) add({ key: `word:${w}`, label: w, kind: "like", terms: [base.length >= 4 ? base : known], weight });
    else unknown.push(w);
  }
  return { wishes, unknown };
}

export const vocabOf = (rows: Indexed[]) => [...new Set(rows.flatMap((r) => r.strong))].filter((w) => w.length >= 4);

export function wishesOf(ids: string[], kind: "like" | "avoid" = "like", weight = 1) {
  return ids.flatMap((id) => {
    if (id === "rule:nomath") return [{ key: id, label: "ikke matte", kind: "rule", rule: "nomath" } as Wish];
    const c = byId.get(id);
    return c ? [conceptWish(c, kind, weight)] : [];
  });
}

export const ruleWish = (rule: Rule, label: string): Wish => ({ key: `rule:${rule}`, label, kind: "rule", rule });
export const placeWish = (label: string, places: string[]): Wish => ({ key: `place:${label}`, label, kind: "place", places });

const passes = (s: Indexed, rule: Rule) => {
  if (rule === "nomath") return !s.math;
  if (rule === "trade") return s.deg === "Fagskole";
  if (rule === "short") return s.yrs <= 1;
  if (rule === "bachelor") return s.deg === "Bachelor";
  if (rule === "long") return s.yrs >= 5;
  if (rule === "online") return !!s.online;
  if (rule === "abroad") return s.country === "USA";
  return s.country === "Norge";
};

export type Suggestion = {
  name: string; first: Indexed; all: Indexed[]; score: number; why: string[]; subject?: Subject;
};

export type Matches = { list: Suggestion[]; relaxed: string[]; surprise: Suggestion[] };

export const leads = (l: NonNullable<Wish["leads"]>, s: StudyRow) => {
  const name = words(s.name);
  return s.yrs >= (l.minYrs ?? 0) && ((!!l.tag && !!s.tags?.includes(l.tag)) || name.some((w) => l.words.some((k) => (k.length < 4 ? w === k : w.startsWith(k))))) && !name.some((w) => l.not?.includes(w));
};

/** Ranks every study. Same name at several schools becomes one suggestion. */
export function match(rows: Indexed[], wishes: Wish[], banned: string[], keep: (s: Indexed) => boolean = () => true): Matches {
  const likes = wishes.filter((w) => w.kind === "like");
  const avoids = wishes.filter((w) => w.kind === "avoid");
  const rules = wishes.filter((w) => w.kind === "rule");
  const places = wishes.filter((w) => w.kind === "place").flatMap((w) => w.places ?? []).map((p) => p.toLowerCase());

  const scored = rows.flatMap((s) => {
    if (!keep(s) || banned.includes(s.name) || (s.subject && banned.includes(`subject:${s.subject.key}`))) return [];
    if (avoids.some((a) => a.terms?.some((t) => hit(t, s.strong)))) return [];
    let score = 0;
    const why: string[] = [];
    let lead = false;
    for (const w of likes) {
      const weight = w.weight ?? 1;
      const strong = w.terms?.some((t) => hit(t, s.strong));
      const weak = !strong && w.terms?.some((t) => hit(t, s.weak));
      const field = w.fields?.includes(s.field);
      if (strong) score += 4 * weight;
      else if (weak) score += 2 * weight;
      if (field && (strong || weak)) score += 1 * weight;
      // Each interest lists the study closest to it first.
      if (strong && hit(w.terms![0], s.strong)) score += 1 * weight;
      if (w.exact?.some((t) => hit(t, s.strong))) score += 6 * weight;
      if (strong && w.terms?.some((t) => s.strong[0].startsWith(t.replace("$", "")))) score += 3 * weight;
      const straight = !!w.leads && leads(w.leads, s);
      if (straight) { score += 40 * weight; lead = true; }
      if (strong || weak || straight) why.push(w.label);
    }
    score += Math.max(0, why.length - 1) * 2;
    if (!score) return [];
    return [{ s, score, why, lead }];
  });

  // Hard wishes first; if they leave next to nothing, loosen them and say so.
  const relaxed: string[] = [];
  let pool = scored;
  const enough = (next: typeof scored) => next.length >= 3 || next.some((x) => x.lead);
  for (const r of rules) {
    const next = pool.filter((x) => passes(x.s, r.rule!));
    if (enough(next)) pool = next;
    else relaxed.push(r.label);
  }
  if (places.length) {
    const next = pool.filter((x) => places.some((p) => x.s.where.includes(p)));
    if (enough(next)) pool = next;
    else relaxed.push(wishes.filter((w) => w.kind === "place").map((w) => w.label).join(" og "));
  }

  const groups = new Map<string, Suggestion>();
  for (const { s, score, why } of pool) {
    const g = groups.get(s.name);
    if (!g) groups.set(s.name, { name: s.name, first: s, all: [s], score, why, subject: s.subject });
    else {
      g.all.push(s);
      if (score > g.score) { g.score = score; g.why = why; g.first = s; }
    }
  }
  const sorted = [...groups.values()].sort((a, b) => b.score - a.score || b.all.length - a.all.length || a.name.localeCompare(b.name, "nb"));
  // Weak matches next to strong ones only add noise.
  const strong = sorted.filter((g) => g.score >= sorted[0].score * 0.3);
  const ranked = strong.length >= 8 ? strong : sorted;

  // Not twelve flavours of one thing: at most three per subject in the first list.
  const list: Suggestion[] = [];
  const count = new Map<string, number>();
  for (const g of ranked) {
    const k = g.subject?.key ?? g.first.field;
    if ((count.get(k) ?? 0) >= 3) continue;
    count.set(k, (count.get(k) ?? 0) + 1);
    list.push(g);
    if (list.length === 12) break;
  }
  const seen = new Set(list.map((g) => g.subject?.key ?? g.first.field));
  const surprise = ranked.filter((g) => !list.includes(g) && !seen.has(g.subject?.key ?? g.first.field)).slice(0, 3);
  return { list, relaxed, surprise };
}
