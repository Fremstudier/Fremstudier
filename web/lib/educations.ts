// Kinds of education, the way people talk about them. Every study lands in exactly
// one: the first match wins, so the narrow kinds come before the broad ones, and
// whatever is left goes to "Andre" under its own section.
import type { Field } from "./data";

export type Education = { slug: string; title: string; section: string; words: string[]; not?: string[] };

export const SECTIONS = [
  "Helse", "Omsorg og sosialt arbeid", "Lærer og pedagogikk", "Teknologi og ingeniør", "IT og data", "Realfag",
  "Økonomi og ledelse", "Jus og politi", "Samfunn", "Språk og litteratur", "Historie, religion og filosofi",
  "Kunst, musikk og scene", "Film, medier og design", "Idrett og friluftsliv", "Natur, landbruk og hav", "Reiseliv", "Fagskole",
];

const edu = (section: string, slug: string, title: string, words: string[], not?: string[]): Education => ({ slug, title, section, words, not });

export const EDUCATIONS: Education[] = [
  edu("Lærer og pedagogikk", "barnehagelaerer", "Barnehagelærer", ["barnehagelærer", "barnehagelærerutdanning"]),
  edu("Lærer og pedagogikk", "grunnskolelaerer", "Grunnskolelærer", ["grunnskolelærer"]),
  edu("Lærer og pedagogikk", "lektor", "Lektor", ["lektor"]),
  edu("Lærer og pedagogikk", "yrkesfaglaerer", "Yrkesfaglærer", ["yrkesfaglærer"]),
  edu("Lærer og pedagogikk", "faglaerer", "Faglærer", ["lærer"]),
  edu("Lærer og pedagogikk", "pedagogikk", "Pedagogikk", ["pedagogikk", "spesialpedagogikk", "skolefritidspedagogikk", "fritidspedagogikk", "læring"]),

  edu("Helse", "medisin", "Medisin", ["medisin"], ["teknologi", "ingeniør"]),
  edu("Helse", "sykepleie", "Sykepleie", ["sykepleie"]),
  edu("Helse", "tannhelse", "Tannlege og tannpleie", ["odontologi", "tannpleie", "tannlege"]),
  edu("Helse", "farmasi", "Farmasi", ["farmasi", "reseptar"]),
  edu("Helse", "fysioterapi", "Fysioterapi", ["fysioterapi"]),
  edu("Helse", "ergoterapi", "Ergoterapi", ["ergoterapi"]),
  edu("Helse", "bioingenior", "Bioingeniør", ["bioingeniør", "bioingeniørfag"]),
  edu("Helse", "radiografi", "Radiografi", ["radiografi"]),
  edu("Helse", "paramedisin", "Paramedisin", ["paramedisin"]),
  edu("Helse", "ernaering", "Ernæring", ["ernæring"], ["trening"]),
  edu("Helse", "dyrehelse", "Veterinær og dyrepleie", ["veterinærmedisin", "dyrepleie"]),

  edu("Omsorg og sosialt arbeid", "vernepleie", "Vernepleie", ["vernepleie"]),
  edu("Omsorg og sosialt arbeid", "barnevern", "Barnevern", ["barnevern", "barnevernspedagog"]),
  edu("Omsorg og sosialt arbeid", "sosialt-arbeid", "Sosialt arbeid", ["sosialt", "sosionom", "velferdsfag"]),

  edu("IT og data", "cybersikkerhet", "Cybersikkerhet", ["cybersikkerhet", "datasikkerhet"]),
  edu("IT og data", "kunstig-intelligens", "Kunstig intelligens og robotikk", ["kunstig", "maskinlæring", "robotikk", "kybernetikk"]),
  edu("IT og data", "spill", "Spill og animasjon", ["spill", "spillteknologi", "spillkunst", "animasjon"]),

  edu("Teknologi og ingeniør", "sivilingenior", "Sivilingeniør", ["sivilingeniør", "siv"]),
  edu("Teknologi og ingeniør", "arkitektur", "Arkitektur", ["arkitektur", "landskapsarkitektur", "landskapsplanlegging", "landskapsingeniør"]),
  edu("Teknologi og ingeniør", "bygg", "Bygg og anlegg", ["bygg", "byggeteknikk", "byggdesign", "byggkonstruksjoner", "bygghandverk", "vann"]),
  edu("Teknologi og ingeniør", "elektro", "Elektro og automatisering", ["elektro", "elektronikk", "elektronisk", "elektroteknologi", "elkraftteknikk", "elektrifisering", "automasjon", "automatisering", "mekatronikk"]),
  edu("Teknologi og ingeniør", "maskin", "Maskin og produktutvikling", ["maskin", "produksjon", "produktutvikling", "flyingeniør", "droneteknologi", "satelitteknologi"], ["film", "dokumentar", "tv", "tvproduksjon", "musikk"]),
  edu("Teknologi og ingeniør", "energi", "Energi og miljø", ["energi", "energiteknologi", "fornybar", "miljøfysikk", "petroleumsteknologi"]),

  edu("IT og data", "data", "Data og programmering", ["informatikk", "data", "datateknologi", "datateknikk", "datavitenskap", "programmering", "it", "ikt", "informasjonsteknologi", "informasjonssystemer", "informasjonsbehandling", "informasjonsvitenskap", "computer", "digitalisering"], ["bibliotek", "serviceledelse"]),

  edu("Realfag", "matematikk", "Matematikk og statistikk", ["matematikk", "matematiske", "statistikk"]),
  edu("Realfag", "fysikk", "Fysikk og astronomi", ["fysikk", "romfysikk", "kjernefysikk", "kvanteteknologi", "nanoteknologi"]),
  edu("Realfag", "geofag", "Geologi og geofag", ["geologi", "geovitenskap", "geofag", "geofysikk", "ingeniørgeologi", "georessurser"]),
  edu("Realfag", "kjemi", "Kjemi", ["kjemi", "biokjemi"]),
  edu("Realfag", "biologi", "Biologi og bioteknologi", ["biologi", "biologisk", "bioteknologi", "biovitenskap", "biomedisin", "biomarin", "molekylærbiologi"]),

  edu("Natur, landbruk og hav", "sjofart", "Sjøfart og maritime fag", ["nautikk", "skipsfart", "shipping", "marin", "marinteknikk", "marinteknisk", "havteknologi", "skipsingeniør"]),
  edu("Natur, landbruk og hav", "havbruk", "Havbruk og fiske", ["havbruk", "havbruksdrift", "akvakultur", "akvamedisin", "fiskeri", "fiskehelse"]),
  edu("Natur, landbruk og hav", "landbruk", "Landbruk", ["agronomi", "jordbruk", "landbruk", "landbruksteknikk", "husdyrvitenskap", "husdyrvelferd", "plantevitenskap", "animal"]),

  edu("Idrett og friluftsliv", "friluftsliv", "Friluftsliv", ["friluftsliv", "friluftslivveiledning"]),
  edu("Natur, landbruk og hav", "naturforvaltning", "Natur og miljø", ["naturforvaltning", "utmarksforvaltning", "skogfag", "økologi", "natur", "miljø", "klima"], ["miljøterapi", "naturfag"]),
  edu("Idrett og friluftsliv", "idrett", "Idrett og trening", ["idrett", "idrettsvitenskap", "idrettscoaching", "trening", "trenerrollen", "personlig", "kroppsøving", "bevegelsesvitenskap", "menneskelig", "sport"], ["e-sport"]),

  edu("Reiseliv", "reiseliv", "Reiseliv og hotell", ["reiseliv", "hotelledelse"]),
  edu("Økonomi og ledelse", "samfunnsokonomi", "Samfunnsøkonomi", ["samfunnsøkonomi", "samfunnsøkonomisk"]),
  edu("Økonomi og ledelse", "eiendom", "Eiendom", ["eiendom", "eiendomsmegling"]),
  edu("Økonomi og ledelse", "logistikk", "Logistikk", ["logistikk", "logistikkledelse", "petroleumslogistikk"]),
  edu("Økonomi og ledelse", "markedsforing", "Markedsføring og innovasjon", ["markedsføring", "markedsføringsledelse", "innovasjon", "entreprenørskap"]),
  edu("Jus og politi", "jus", "Jus", ["rettsvitenskap", "jus", "juss", "forretningsjus"], ["eiendomsmegling", "politikk"]),
  edu("Økonomi og ledelse", "okonomi", "Økonomi og administrasjon", ["økonomi", "bedriftsøkonomi", "regnskap", "helseøkonomi", "economics", "finans"], ["filosofi"]),
  edu("Økonomi og ledelse", "ledelse", "Ledelse og organisasjon", ["ledelse", "administrasjon", "organisasjon", "personalledelse", "hr", "hrm", "human", "prosjektledelse", "serviceledelse"], ["organisasjonspsykologi", "humaniora", "kulturledelse", "filosofi"]),

  edu("Jus og politi", "politi", "Politi og toll", ["politiutdanning", "toll"]),
  edu("Samfunn", "kriminologi", "Kriminologi", ["kriminologi"]),
  edu("Samfunn", "psykologi", "Psykologi", ["psykologi", "organisasjonspsykologi", "psychology"]),
  edu("Samfunn", "sosiologi", "Sosiologi og antropologi", ["sosiologi", "sosialantropologi"]),
  edu("Samfunn", "statsvitenskap", "Statsvitenskap og internasjonale studier", ["statsvitenskap", "politikk", "internasjonale", "internasjonal", "europastudier", "fred", "freds", "utviklingsstudier", "globale"]),
  edu("Samfunn", "geografi", "Geografi og planlegging", ["geografi", "samfunnsgeografi", "samfunnsplanlegging", "by", "byplanlegging"]),
  edu("Samfunn", "samfunnsfag", "Samfunnsfag", ["samfunnsfag", "samfunnskunnskap", "samfunnsvitenskapelige"]),
  edu("Samfunn", "kjonn", "Kjønn og likestilling", ["kjønn", "kjønnsstudier", "likestilling", "demokrati"]),
  edu("Samfunn", "beredskap", "Beredskap og sikkerhet", ["beredskap", "krisehåndtering", "samfunnssikkerhet", "sikkerhet"]),

  edu("Språk og litteratur", "tegnsprak", "Tegnspråk", ["tegnspråk"]),
  edu("Språk og litteratur", "engelsk", "Engelsk", ["engelsk"]),
  edu("Språk og litteratur", "nordisk", "Norsk og nordisk", ["norsk", "nordisk", "norrøn"]),
  edu("Språk og litteratur", "samisk", "Samisk", ["nordsamisk", "lulesamisk", "samisk"]),
  edu("Språk og litteratur", "fremmedsprak", "Fremmedspråk", ["fransk", "spansk", "tysk", "italiensk", "russisk", "japansk", "japan", "kinesisk", "kina", "arabisk", "latin", "midtøsten", "klassisk", "klassiske", "antikkens"]),
  edu("Språk og litteratur", "litteratur", "Litteratur og skriving", ["litteraturvitenskap", "litteratur", "skriving", "retorikk"]),

  edu("Historie, religion og filosofi", "historie", "Historie", ["historie", "idéhistorie", "kulturhistorie"], ["kunsthistorie"]),
  edu("Historie, religion og filosofi", "filosofi", "Filosofi og etikk", ["filosofi", "etikk"], ["religion", "kristendom"]),
  edu("Historie, religion og filosofi", "religion", "Religion og teologi", ["religion", "religionsvitenskap", "teologi", "kristendom", "bibel", "bibelen", "livssyn"]),
  edu("Historie, religion og filosofi", "kulturarv", "Arkeologi og kulturarv", ["arkeologi", "kulturarv", "kulturminneforvaltning"]),

  edu("Kunst, musikk og scene", "musikk", "Musikk", ["musikk", "musikkvitenskap", "musikkterapi", "musikkteknologi", "musikkformidling", "folkemusikk", "utøvende"]),
  edu("Kunst, musikk og scene", "teater", "Teater og drama", ["teater", "teatervitenskap", "teaterproduksjon", "skuespill", "drama"]),
  edu("Film, medier og design", "journalistikk", "Journalistikk", ["journalistikk", "fotojournalistikk"]),
  edu("Film, medier og design", "film", "Film og TV", ["film", "filmproduksjon", "filmvitenskap", "dokumentar", "prosjekt"], ["innovasjon"]),
  edu("Film, medier og design", "design", "Design", ["design", "interaksjonsdesign", "mediedesign", "produktdesign"], ["dentale"]),
  edu("Film, medier og design", "kommunikasjon", "Kommunikasjon og medier", ["kommunikasjon", "medier", "mediefag", "medieproduksjon", "medievitenskap", "pr", "innholdsproduksjon"]),
  edu("Film, medier og design", "bibliotek", "Bibliotek og arkiv", ["bibliotek", "arkiv", "arkivvitenskap", "dokumentasjonsforvaltning", "skolebibliotekkunnskap", "medie"]),
  edu("Kunst, musikk og scene", "kunst", "Kunst og håndverk", ["kunst", "kunsthistorie", "kunstfag", "visuell", "tegning", "tradisjonskunst", "håndverk", "materialbasert", "estetikk"]),

];

const FIELD_SECTION: Record<Field, string> = {
  "Samfunn og psykologi": "Samfunn", "IT og informatikk": "IT og data", "Teknologi og ingeniør": "Teknologi og ingeniør",
  "Helse og sosial": "Helse", "Jus og politi": "Jus og politi", "Økonomi og ledelse": "Økonomi og ledelse",
  "Lærer og lektor": "Lærer og pedagogikk", "Pedagogikk": "Lærer og pedagogikk", "Språk og litteratur": "Språk og litteratur",
  "Historie og religion": "Historie, religion og filosofi", "Matte og naturfag": "Realfag", "Kunst og musikk": "Kunst, musikk og scene",
  "Idrett og friluftsliv": "Idrett og friluftsliv", "Media og journalistikk": "Film, medier og design",
  "Landbruk og fiskeri": "Natur, landbruk og hav", "Reiseliv": "Reiseliv", "Annet": "Samfunn",
};

const otherSlug = (section: string) => `andre-${section.toLowerCase().replace(/[^a-zæøå]+/g, "-").replace(/æ/g, "ae").replace(/ø/g, "o").replace(/å/g, "a")}`;

const OTHERS: Education[] = SECTIONS.map((s) => edu(s, otherSlug(s), `Andre studier: ${s.toLowerCase().replace("it og", "IT og")}`, []));

// Fagskoler are one kind of education: a shorter, practical road to a job.
const FAGSKOLE: [string, string, Field[]][] = [
  ["fagskole-teknologi", "Fagskole: teknologi", ["Teknologi og ingeniør"]],
  ["fagskole-helse", "Fagskole: helse og oppvekst", ["Helse og sosial", "Pedagogikk"]],
  ["fagskole-okonomi", "Fagskole: økonomi og ledelse", ["Økonomi og ledelse"]],
  ["fagskole-it", "Fagskole: IT", ["IT og informatikk"]],
  ["fagskole-natur", "Fagskole: landbruk og hav", ["Landbruk og fiskeri"]],
  ["fagskole-mat", "Fagskole: mat og reiseliv", ["Reiseliv"]],
  ["fagskole-kreativ", "Fagskole: kunst og medier", ["Kunst og musikk", "Media og journalistikk"]],
];
const FAG = FAGSKOLE.map(([slug, title]) => edu("Fagskole", slug, title, []));
const fagFor = (field: Field) => FAG[Math.max(0, FAGSKOLE.findIndex((f) => f[2].includes(field)))];

export const ALL_EDUCATIONS = [...EDUCATIONS, ...OTHERS, ...FAG];

export function educationOf(name: string, field: Field, deg?: string): Education {
  if (deg === "Fagskole") return fagFor(field);
  const words = name.toLowerCase().split(/[^a-zæøå0-9]+/).filter(Boolean);
  const found = EDUCATIONS.find((e) => words.some((w) => e.words.some((k) => (k.length <= 3 ? w === k : w.startsWith(k)))) && !words.some((w) => e.not?.includes(w)));
  return found ?? OTHERS.find((o) => o.section === FIELD_SECTION[field])!;
}
