// Samordna opptak's requirement codes, in plain Norwegian. Summarised from
// their list; the full wording and any exemptions are at the source.
export const REQ_SOURCE = "https://www.samordnaopptak.no/universitet-og-hogskole/opptakskrav/spesielle-opptakskrav/liste-over-kravkoder.html";

export type ReqGroup = "matte" | "laerer" | "prove" | "jobb" | "sprak";

export const REQ_GROUPS: Record<ReqGroup, string> = {
  matte: "Matematikk og realfag",
  laerer: "Lærerutdanning",
  prove: "Opptaksprøve eller arbeidsprøver",
  jobb: "Jobb, fagbrev, førerkort eller bosted",
  sprak: "Språk",
};

const R1 = "Matematikk R1 (eller S1 og S2)";
const PAIR = "ett realfagspar (for eksempel Fysikk 1 og 2 eller Kjemi 1 og 2)";
const NO3 = "minst 3 i snitt i norsk";
const TEST = (who: string) => `Opptaksprøve hos ${who}.`;
const VOC = (trade: string) => `Fagbrev innen ${trade}, og minst to års relevant arbeid.`;

export const REQS: Record<string, { text: string; group: ReqGroup }> = {
  MATRS: { text: `${R1}.`, group: "matte" },
  REALFA: { text: `${R1}, pluss R2 eller ${PAIR}.`, group: "matte" },
  REALR2: { text: `${R1} og R2, pluss ${PAIR}.`, group: "matte" },
  REAR2S: { text: `${R1} og R2, pluss ${PAIR}. Samfunnsøkonomi kan telle.`, group: "matte" },
  REALKJ: { text: `${R1}, Kjemi 1, og enten Fysikk 1, Biologi 1 eller Kjemi 2.`, group: "matte" },
  MATTEK: { text: `${R1}, pluss R2 eller ${PAIR}. Enkelte forkurs gir fritak.`, group: "matte" },
  MATTE4: { text: "Minst 4 i snitt i matematikk.", group: "matte" },
  EN4MAT: { text: `${R1}, og minst 4 i snitt i engelsk.`, group: "matte" },
  HING: { text: `${R1}, R2 og Fysikk 1. Enkelte forkurs og fagskoler gir fritak.`, group: "matte" },
  SIVING: { text: `${R1}, R2 og Fysikk 1. Enkelte forkurs og fagskoler gir fritak.`, group: "matte" },
  ING4R2: { text: `${R1}, minst 4 i R2, og Fysikk 1. Enkelte forkurs gir fritak.`, group: "matte" },
  ORTO: { text: `${R1}, R2 og Fysikk 1.`, group: "matte" },
  MEROD: { text: `${R1}, Fysikk 1, og Kjemi 1 og 2.`, group: "matte" },
  VETE: { text: `${R1}, og Kjemi 1 og 2.`, group: "matte" },
  BIOI: { text: `${R1}, og enten Fysikk 1, Kjemi 1 eller Biologi 1.`, group: "matte" },
  ARKN: { text: `${R1}, R2 og Fysikk 1.`, group: "matte" },
  MARTE: { text: "Uten generell studiekompetanse kan et godkjent forkurs eller en godkjent fagskole gi opptak.", group: "matte" },
  LÆRER: { text: `Lærerkravet: ${NO3}, minst 3 i snitt i matematikk, og minst 35 skolepoeng.`, group: "laerer" },
  LÆRALT: { text: `${NO3[0].toUpperCase() + NO3.slice(1)}, og enten minst 4 i matematikk med 35 skolepoeng, eller minst 3 i matematikk med 40 skolepoeng.`, group: "laerer" },
  LÆREAL: { text: `Lektorkrav: ${NO3}, 35 skolepoeng, ${R1}, pluss R2 eller ${PAIR}.`, group: "laerer" },
  LÆREA2: { text: `Lektorkrav: ${NO3}, 35 skolepoeng, ${R1} og R2, pluss ${PAIR}.`, group: "laerer" },
  NO3S35: { text: `${NO3[0].toUpperCase() + NO3.slice(1)}, og minst 35 skolepoeng.`, group: "laerer" },
  NORSK4: { text: "Minst 4 i snitt i norsk.", group: "sprak" },
  ENG4: { text: "Minst 4 i snitt i engelsk.", group: "sprak" },
  SAMI: { text: "Samisk som første- eller andrespråk, eller bestått språkprøve.", group: "sprak" },
  SAMN3S: { text: "Minst 3 i snitt i norsk, og samisk som første- eller andrespråk.", group: "sprak" },
  SAMLUN: { text: "Lulesamisk som første- eller andrespråk, eller annen ordning fra Nord universitet.", group: "sprak" },
  ANIM: { text: "Godkjente arbeidsprøver og opptaksprøve med intervju.", group: "prove" },
  ANIDIG: { text: "Opptaksprøve og innsendte arbeider.", group: "prove" },
  ARKA: { text: TEST("skolen"), group: "prove" }, ARKI: { text: TEST("skolen"), group: "prove" }, ARKL: { text: TEST("skolen"), group: "prove" },
  FOTO: { text: TEST("OsloMet"), group: "prove" }, PROD: { text: TEST("OsloMet"), group: "prove" }, OSLMTT: { text: TEST("OsloMet"), group: "prove" },
  LUPMUI: { text: TEST("Universitetet i Innlandet"), group: "prove" }, MUFOIN: { text: TEST("Universitetet i Innlandet"), group: "prove" },
  TVPRO: { text: TEST("Universitetet i Innlandet"), group: "prove" }, TVREG: { text: TEST("Universitetet i Innlandet"), group: "prove" }, TVTEK: { text: TEST("Universitetet i Innlandet"), group: "prove" },
  MUNTNU: { text: TEST("NTNU"), group: "prove" }, MUSIT: { text: "Godkjente arbeider innen musikkteknologi.", group: "prove" },
  MUSUIB: { text: TEST("Universitetet i Bergen"), group: "prove" }, MUSUIO: { text: TEST("Universitetet i Oslo"), group: "prove" },
  MUNLAL: { text: TEST("NLA Høgskolen"), group: "prove" }, MUNLAP: { text: TEST("NLA Høgskolen"), group: "prove" },
  DRAHVL: { text: "Særskilte ferdigheter i drama og teater, etter reglene til Høgskulen på Vestlandet.", group: "prove" },
  POLITI: { text: "Søknadsbrev, legeerklæring og politiattest, sendt til Politihøgskolen. Frist 1. mars.", group: "prove" },
  PREHOS: { text: "Gyldig førerkort klasse B innen 1. mars, og bestått fysisk opptaksprøve.", group: "jobb" },
  ARBBLD: { text: "Fast jobb på minst 40 % i barnehage, med avtale med arbeidsgiver.", group: "jobb" },
  ARBLLI: { text: "Jobb på minst 40 % i barnehage under studiet.", group: "jobb" },
  FØHIOA: { text: "Relevant jobb på minst 40 % i barnehage under studiet.", group: "jobb" },
  IDRHD: { text: "Signert arbeidsavtale med en idrettsklubb tilknyttet Norges idrettsforbund.", group: "jobb" },
  MYDINN: { text: "Signert avtale om praksis i en operativ tjeneste, som Forsvaret, politiet eller redningstjenesten.", group: "jobb" },
  SODH: { text: "Relevant jobb på 50 % under studiet, eller to års relevant erfaring siste fem år.", group: "jobb" },
  TRADHV: { text: "Relevant fagbrev eller svennebrev.", group: "jobb" },
  TRAF: { text: "Må oppfylle førerkortkravene for å bli trafikklærer.", group: "jobb" },
  SYNORN: { text: "Må bo i en av kommunene på listen til Samordna opptak (Nord-Trøndelag).", group: "jobb" },
  SYNORV: { text: "Må bo i en av kommunene på listen til Samordna opptak (Nordland).", group: "jobb" },
  SYUSNH: { text: "Må bo i en av kommunene på listen til Samordna opptak (Buskerud-området).", group: "jobb" },
  SYUSNN: { text: "Må bo i en av kommunene på listen til Samordna opptak (Telemark og Vestfold).", group: "jobb" },
  YLBYGA: { text: VOC("bygg- og anleggsteknikk"), group: "jobb" }, YLDT: { text: VOC("håndverk, design og produktutvikling"), group: "jobb" },
  YLEL: { text: VOC("elektrofag"), group: "jobb" }, YLFBI: { text: VOC("frisør, blomster, interiør og eksponeringsdesign"), group: "jobb" },
  YLHS: { text: VOC("helse- og oppvekstfag"), group: "jobb" }, YLIM: { text: VOC("IT og medieproduksjon"), group: "jobb" },
  YLNAT: { text: VOC("naturbruk"), group: "jobb" }, YLREMA: { text: VOC("restaurant- og matfag"), group: "jobb" },
  YLSERV: { text: VOC("salg, service og reiseliv"), group: "jobb" }, YLTEKP: { text: VOC("teknologi- og industrifag"), group: "jobb" },
};

/** Plain words for a code; GENS needs none, so it returns nothing. */
export function reqText(code?: string) {
  if (!code || code === "GENS") return undefined;
  if (code.startsWith("F-")) return "Fagskolen har egne krav, som oftest fagbrev eller relevant erfaring. Se skolens side.";
  return REQS[code]?.text ?? `Studiet har et eget krav (kode ${code}). Se Samordna opptak.`;
}
