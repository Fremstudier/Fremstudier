// Every word a student meets on the way to a place, in plain language. Pages link
// here with <Term>. Each answer names where it comes from.
export type GuideEntry = { slug: string; title: string; text: string; source?: { label: string; url: string } };
export type GuideSection = { slug: string; title: string; lead: string; entries: GuideEntry[] };

const SO = "https://www.samordnaopptak.no/universitet-og-hogskole";
const points = { label: "Samordna opptak, poengberegning", url: `${SO}/poengberegning/` };

export const RULES_2028 = {
  label: "Regjeringen, de nye opptaksreglene",
  url: "https://www.regjeringen.no/no/aktuelt/slik-blir-de-nye-reglene-for-opptak-til-hoyere-utdanning/id3118553/",
};

export const GUIDE: GuideSection[] = [
  {
    slug: "poeng", title: "Poeng", lead: "Plassene på de fleste studier går til dem med flest poeng. Slik regnes de.",
    entries: [
      { slug: "karakterpoeng", title: "Karakterpoeng", text: "Karaktersnittet på vitnemålet ganget med 10. Snitt 4,6 gir 46 poeng.", source: points },
      { slug: "realfagspoeng", title: "Realfagspoeng og språkpoeng", text: "Ekstrapoeng for fag fra videregående. R2 og Fysikk 2 gir 1 poeng hver, R1, S1, S2 og Fysikk 1 gir 0,5, og Kjemi 2 og Biologi 2 gir 0,5. Fremmedspråk som programfag gir også poeng. Du kan få maks 4 til sammen.", source: { label: "Samordna opptak, realfagspoeng", url: `${SO}/poengberegning/realfagspoeng.html` } },
      { slug: "skolepoeng", title: "Skolepoeng", text: "Karakterpoeng pluss realfags- og språkpoeng, kjønnspoeng og poeng for opptaksprøver. Dette er tallet som teller i kvoten for førstegangsvitnemål.", source: points },
      { slug: "konkurransepoeng", title: "Konkurransepoeng", text: "Skolepoeng pluss alderspoeng og tilleggspoeng. Dette er tallet som teller i ordinær kvote.", source: points },
      { slug: "alderspoeng", title: "Alderspoeng", text: "2 poeng for hvert år fra året du fyller 20, opptil 8 poeng. Gjelder bare i ordinær kvote, og du får dem automatisk. Fjernes fra 2028.", source: { label: "Samordna opptak, alderspoeng", url: `${SO}/poengberegning/alderspoeng.html` } },
      { slug: "tilleggspoeng", title: "Tilleggspoeng", text: "Inntil 2 poeng i ordinær kvote for folkehøgskole, førstegangstjeneste, siviltjeneste, fagskole eller høyere utdanning. 30 studiepoeng gir 1 poeng, og 60 gir 2. Du får aldri mer enn 2 til sammen.", source: { label: "Samordna opptak, tilleggspoeng", url: `${SO}/poengberegning/tilleggspoeng.html` } },
      { slug: "kjonnspoeng", title: "Kjønnspoeng", text: "1 eller 2 ekstra poeng på noen få studier der ett kjønn er i klart mindretall. Du får dem automatisk. Fjernes fra 2028.", source: { label: "Samordna opptak, kjønnspoeng", url: `${SO}/poengberegning/kjonnspoeng.html` } },
    ],
  },
  {
    slug: "kvoter", title: "Kvoter og poenggrenser", lead: "Du konkurrerer om plassene i en kvote. Hver kvote har sin egen grense.",
    entries: [
      { slug: "forstegangsvitnemal", title: "Kvote for førstegangsvitnemål", text: "Halvparten av plassene. Her teller bare skolepoeng, og du må være 21 år eller yngre i opptaksåret. Tar du opp eller forbedrer fag slik at vitnemålet endres, er du ikke lenger med her, bare i ordinær kvote.", source: { label: "Utdanning.no, slik beregner du poeng", url: "https://utdanning.no/tema/soknad_og_opptak/slik_beregner_du_poeng" } },
      { slug: "ordinaer-kvote", title: "Ordinær kvote", text: "Alle søkere er med her, også dem i førstegangskvoten. Her teller konkurransepoeng, så grensen er ofte høyere fordi mange har alders- og tilleggspoeng.", source: { label: "Samordna opptak, ordinær kvote", url: `${SO}/opptakskvoter/ordiner-kvote.html` } },
      { slug: "andre-kvoter", title: "Andre kvoter", text: "Noen studier har egne kvoter, for eksempel nordnorsk kvote, samisk språkkompetanse og kvote for søkere med forkurs. Du må dokumentere at du hører til kvoten.", source: { label: "Samordna opptak, opptakskvoter", url: `${SO}/opptakskvoter` } },
      { slug: "poenggrense", title: "Poenggrense", text: "Poengene til den siste som fikk tilbud. Grensen settes ikke på forhånd. Den kommer av hvor mange som søkte, hvor mange poeng de hadde og hvor mange plasser studiet har. Derfor sier den hvor vanskelig det var å komme inn, ikke hva som kreves neste år, og den sier ikke hvor bra studiet er.", source: { label: "Samordna opptak, poenggrenser", url: `${SO}/poengberegning/poenggrenser.html` } },
      { slug: "forstevalg", title: "Førstevalg", text: "Studiet du setter øverst i søknaden. Tallet på førstevalg per studieplass sier mye om hvor populært et studium er. Du kan fortsatt komme inn selv om mange har det som førstevalg, for det er poengene som avgjør.", source: { label: "Samordna opptak og HK-dir, søker- og tilbudstall", url: "https://hkdir.no/sokertall-fra-samordna-opptak-til-nedlasting" } },
      { slug: "alle-kom-inn", title: "«Alle kom inn»", text: "Står det dette, var det ingen poenggrense det året. Alle som oppfylte kravene fikk tilbud. Det kan endre seg neste år hvis flere søker." },
    ],
  },
  {
    slug: "krav", title: "Opptakskrav", lead: "Poeng hjelper ikke hvis du mangler et krav. Kravene må være oppfylt før poengene teller.",
    entries: [
      { slug: "gsk", title: "Generell studiekompetanse", text: "Grunnkravet for de fleste studier: fullført og bestått videregående med bestemte fellesfag. Det holder for omtrent to av tre studier her." },
      { slug: "spesielle-krav", title: "Spesielle krav", text: "Noen studier krever bestemte fag eller karakterer, for eksempel R2 og Fysikk 1 for ingeniør, eller minst 3 i norsk og matematikk for lærer. Studiesiden sier hva som gjelder.", source: { label: "Samordna opptak, liste over kravkoder", url: `${SO}/opptakskrav/spesielle-opptakskrav/liste-over-kravkoder.html` } },
      { slug: "opptaksprove", title: "Opptaksprøve", text: "Noen utdanninger, for eksempel musikk, film, arkitektur og animasjon, velger ut søkere med prøver eller arbeider du sender inn. Fristene er ofte tidligere enn ellers." },
      { slug: "23-5", title: "23/5-regelen", text: "Har du ikke fullført alle fellesfagene, kan du ha rett til opptak hvis du fyller 23 år i opptaksåret og har fem års arbeid eller utdanning, pluss seks fellesfag. Kravet om praksis tas bort fra opptaket til 2027–2028.", source: { label: "Samordna opptak, 23/5-regelen", url: `${SO}/poengberegning/karakterpoeng/23-5-regelen.html` } },
    ],
  },
  {
    slug: "studier", title: "Studier og grader", lead: "Hva ordene på en studieside betyr.",
    entries: [
      { slug: "studiepoeng", title: "Studiepoeng", text: "Mål på hvor mye et studium er. Ett år på fulltid er 60 studiepoeng, og en bachelor er vanligvis 180." },
      { slug: "arsstudium", title: "Årsstudium", text: "Ett år med ett fag, 60 studiepoeng. Fint hvis du vil prøve et fag, og det kan ofte telle inn i en bachelor." },
      { slug: "bachelor", title: "Bachelor", text: "Grad på vanligvis tre år. Mange går rett ut i jobb etterpå, og andre tar en master." },
      { slug: "master", title: "Master og sivilingeniør", text: "To år etter en bachelor, eller fem år samlet (for eksempel sivilingeniør og lektor)." },
      { slug: "profesjon", title: "Profesjonsstudium", text: "Lengre utdanning rettet mot ett yrke, for eksempel lege, psykolog eller jurist." },
      { slug: "normert-tid", title: "Normert tid", text: "Tiden studiet er ment å ta på fulltid. At mange ikke blir ferdige i tide betyr ikke at de sluttet. Mange bruker litt lengre tid.", source: { label: "DBH, gjennomføring og frafall", url: "https://dbh.hkdir.no/tall-og-statistikk" } },
    ],
  },
  {
    slug: "soknad", title: "Søknaden", lead: "Slik går det for seg hos Samordna opptak.",
    entries: [
      { slug: "prioritering", title: "Prioritering", text: "Du setter opp studieønskene i den rekkefølgen du helst vil ha dem, og får tilbud på det øverste du kommer inn på. Rekkefølgen kan endres fram til 1. juli.", source: { label: "Samordna opptak, tidsfrister", url: `${SO}/tidsfrister/` } },
      { slug: "tidlig-opptak", title: "Tidlig opptak", text: "Noen studier lar deg søke innen 1. mars og få svar i mai. Dokumentasjon må være lastet opp innen 20. mars.", source: { label: "Samordna opptak, tidlig opptak", url: `${SO}/slik-soker-du/tidlig-opptak.html` } },
      { slug: "suppleringsopptak", title: "Hovedopptak og suppleringsopptak", text: "Svarene kommer 20. juli, og du må svare innen fristen, ellers mister du tilbudet. Takker noen nei, går plassen videre i suppleringsopptakene fra rundt 5. august.", source: { label: "Samordna opptak, tidsfrister", url: `${SO}/tidsfrister/` } },
    ],
  },
];

export const YEAR_WHEEL: [string, string][] = [
  ["1. februar", "Søknaden åpner, og studieoversikten kommer."],
  ["1. mars", "Frist for Politihøgskolen, tidlig opptak, særskilt vurdering og realkompetanse."],
  ["20. mars", "Dokumentasjon lastet opp for dem med frist 1. mars."],
  ["15. april", "Ordinær søknadsfrist og frist for dokumentasjon."],
  ["1. juli", "Siste dag for å endre rekkefølgen på studieønskene."],
  ["20. juli", "Svar fra hovedopptaket. Ledige plasser kan søkes samme dag."],
  ["24. juli", "Siste frist for å svare på tilbudet."],
  ["Rundt 5. august", "Suppleringsopptakene starter for dem på venteliste."],
];

export const CHANGES: { when: string; items: string[] }[] = [
  { when: "Opptaket til 2027–2028", items: ["Poengene regnes som før.", "Likt poengtall avgjøres ved loddtrekning, ikke etter alder.", "Kravet om praksis i 23/5-regelen tas bort.", "Skolene kan bruke lokale opptaksprøver mer."] },
  { when: "Opptaket til 2028–2029", items: ["Kvoten for førstegangsvitnemål øker fra 50 til 65 prosent, og aldersgrensen fra 21 til 23 år.", "Realfagspoeng halveres, til maks 2.", "Språkpoeng, alderspoeng og kjønnspoeng fjernes.", "Poeng for folkehøgskole, fagskole og høyere utdanning fjernes.", "Poeng for førstegangstjeneste og siviltjeneste halveres, til 1."] },
];
