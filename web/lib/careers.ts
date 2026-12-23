// Jobs and the road to them. Routes are summarised from utdanning.no's job
// descriptions (linked on each page); the studies come from the catalogue itself.
export type Step = { title: string; text: string; years?: number };

export type Career = {
  slug: string; title: string; say: string[]; what: string;
  /** Art for the film, from lib/subjects. */
  art?: string;
  /** `tag`: some studies lead there without saying so in the name, like the engineering masters at NTNU. */
  study?: { words: string[]; not?: string[]; minYrs?: number; tag?: string };
  steps: Step[];
  /** Roads that don't go through Samordna opptak. */
  other?: string;
  ut?: string;
};

const AUTH = "Du søker Helsedirektoratet om autorisasjon, og da kan du jobbe i yrket.";

export const CAREERS: Career[] = [
  { slug: "lege", title: "lege", say: ["lege", "doktor", "fastlege", "kirurg"], art: "doctor", what: "Du undersøker pasienter og behandler sykdom og skade, på sykehus, legekontor eller i forskning.", study: { words: ["medisin"], not: ["teknologi", "ingeniør"], minYrs: 6 }, ut: "lege",
    steps: [{ title: "Medisinstudiet", text: "Profesjonsstudium med pasientkontakt gjennom hele utdanningen.", years: 6 }, { title: "Autorisasjon og LIS1", text: "Du blir autorisert lege, og tar 12 måneder på sykehus og 6 måneder i kommunen.", years: 1.5 }, { title: "Spesialist", text: "De fleste fortsetter som spesialist, for eksempel fastlege eller kirurg. Hele spesialiseringen tar minst seks og et halvt år etter autorisasjon, LIS1 medregnet." }] },
  { slug: "psykiater", title: "psykiater", say: ["psykiater"], art: "doctor", what: "Du er lege med spesialisering i psykisk helse.", study: { words: ["medisin"], not: ["teknologi", "ingeniør"], minYrs: 6 }, ut: "psykiater",
    steps: [{ title: "Medisinstudiet", text: "Du må først bli lege.", years: 6 }, { title: "Felles del etter studiet", text: "Ett år på sykehus og et halvt år i kommunen.", years: 1.5 }, { title: "Spesialisering", text: "Fem år med spesialisering i psykiatri.", years: 5 }] },
  { slug: "psykolog", title: "psykolog", say: ["psykolog", "terapeut"], art: "psych", what: "Du utreder og behandler psykiske plager. Psykolog er en beskyttet tittel.", study: { words: ["psykologi"], minYrs: 6 }, ut: "psykolog",
    steps: [{ title: "Profesjonsstudiet i psykologi", text: "Seksårig utdanning med klinisk praksis. Bare dette gir tittelen psykolog.", years: 6 }, { title: "Autorisasjon", text: AUTH }], other: "En bachelor i psykologi er et fint studium, men den gir ikke tittelen psykolog og du kan ikke behandle pasienter med den alene." },
  { slug: "sykepleier", title: "sykepleier", say: ["sykepleier", "sykepleie", "intensivsykepleier", "helsesykepleier", "helsesøster"], art: "heart", what: "Du tar vare på mennesker som er syke, på sykehus, sykehjem eller i kommunen.", study: { words: ["sykepleie"] }, ut: "sykepleier",
    steps: [{ title: "Bachelor i sykepleie", text: "Tre år med teori og mye praksis.", years: 3 }, { title: "Autorisasjon", text: AUTH }, { title: "Videre hvis du vil", text: "Mange spesialiserer seg, for eksempel innen intensiv, anestesi eller som helsesykepleier." }] },
  { slug: "jordmor", title: "jordmor", say: ["jordmor", "jordmødre"], art: "heart", what: "Du følger kvinner gjennom svangerskap og fødsel.", study: { words: ["sykepleie"] }, ut: "jordmor",
    steps: [{ title: "Bachelor i sykepleie", text: "Du må først bli sykepleier.", years: 3 }, { title: "Jobb som sykepleier", text: "Minst ett år.", years: 1 }, { title: "Spesialisering", text: "To år i svangerskapsomsorg, fødselshjelp og kvinnehelse.", years: 2 }] },
  { slug: "tannlege", title: "tannlege", say: ["tannlege", "tannleger"], art: "tooth", what: "Du forebygger og behandler sykdommer i tenner og munn.", study: { words: ["odontologi"] }, ut: "tannlege",
    steps: [{ title: "Odontologi", text: "Profesjonsstudium med behandling av ekte pasienter.", years: 5 }, { title: "Autorisasjon", text: AUTH }] },
  { slug: "veterinaer", title: "veterinær", say: ["veterinær", "dyrlege"], art: "vet", what: "Du behandler dyr og passer på dyrehelse og mattrygghet.", study: { words: ["veterinærmedisin"] }, ut: "veterinaer",
    steps: [{ title: "Veterinærmedisin ved NMBU", text: "Eneste studiet i Norge. Det går også an å studere i utlandet.", years: 5.5 }, { title: "Autorisasjon", text: "Mattilsynet gir autorisasjon til veterinærer." }] },
  { slug: "dyrepleier", title: "dyrepleier", say: ["dyrepleier"], art: "vet", what: "Du jobber sammen med veterinærer og tar deg av dyr som er syke eller skadet.", study: { words: ["dyrepleie"] },
    steps: [{ title: "Bachelor i dyrepleie", text: "Teori og praksis med dyr.", years: 3 }] },
  { slug: "farmasoyt", title: "farmasøyt", say: ["farmasøyt", "apoteker", "reseptar", "provisor"], art: "pills", what: "Du jobber med legemidler, ofte på apotek eller i legemiddelindustrien.", study: { words: ["farmasi", "reseptar"] }, ut: "farmasoyt",
    steps: [{ title: "Farmasi", text: "Tre år gir deg tittelen reseptarfarmasøyt. Fem år gir provisorfarmasøyt.", years: 3 }, { title: "Autorisasjon", text: AUTH }] },
  { slug: "fysioterapeut", title: "fysioterapeut", say: ["fysioterapeut", "fysio"], art: "runner", what: "Du hjelper folk tilbake etter skader og sykdom, og med å bevege seg bedre.", study: { words: ["fysioterapi"] }, ut: "fysioterapeut",
    steps: [{ title: "Bachelor i fysioterapi", text: "Teori om kroppen og praksis med pasienter.", years: 3 }, { title: "Autorisasjon", text: "Du må ha autorisasjon for å jobbe som fysioterapeut. Sjekk kravene hos Helsedirektoratet." }] },
  { slug: "ergoterapeut", title: "ergoterapeut", say: ["ergoterapeut"], what: "Du hjelper folk å klare hverdagen sin selv etter sykdom eller skade.", study: { words: ["ergoterapi"] }, ut: "ergoterapeut",
    steps: [{ title: "Bachelor i ergoterapi", text: "Teori og praksis.", years: 3 }, { title: "Autorisasjon", text: AUTH }] },
  { slug: "bioingenior", title: "bioingeniør", say: ["bioingeniør"], art: "dna", what: "Du analyserer prøver på laboratoriet, slik at legene vet hva pasienten feiler.", study: { words: ["bioingeniør"] }, ut: "bioingenior",
    steps: [{ title: "Bachelor i bioingeniørfag", text: "Mye tid på laboratoriet.", years: 3 }, { title: "Autorisasjon", text: AUTH }] },
  { slug: "radiograf", title: "radiograf", say: ["radiograf"], art: "doctor", what: "Du tar røntgen- og MR-bilder av pasienter.", study: { words: ["radiografi"] }, ut: "radiograf",
    steps: [{ title: "Bachelor i radiografi", text: "Teori, teknologi og pasientpraksis.", years: 3 }, { title: "Autorisasjon", text: AUTH }] },
  { slug: "paramedisiner", title: "paramedisiner", say: ["paramedisiner", "paramedic", "ambulansearbeider", "ambulanse", "ambulansesjåfør"], art: "ambulance", what: "Du gir akutthjelp og tar raske avgjørelser før pasienten kommer til sykehus.", study: { words: ["paramedisin"] }, ut: "ambulansearbeider",
    steps: [{ title: "Bachelor i paramedisin", text: "Tre år på universitet eller høgskole.", years: 3 }, { title: "Autorisasjon", text: AUTH }], other: "Du kan også ta ambulansefag på videregående, med to år på skole og to år i bedrift." },
  { slug: "vernepleier", title: "vernepleier", say: ["vernepleier"], art: "social", what: "Du hjelper mennesker med funksjonsnedsettelser å leve gode liv.", study: { words: ["vernepleie"] }, ut: "vernepleier",
    steps: [{ title: "Bachelor i vernepleie", text: "Helsefag og sosialfag med praksis.", years: 3 }, { title: "Autorisasjon", text: AUTH }] },
  { slug: "sosionom", title: "sosionom", say: ["sosionom", "sosialarbeider"], art: "social", what: "Du hjelper mennesker som har det vanskelig, for eksempel i Nav, kommunen eller på sykehus.", study: { words: ["sosialt", "sosionom"] }, ut: "sosionom",
    steps: [{ title: "Bachelor i sosialt arbeid", text: "Teori og praksis med mennesker.", years: 3 }] },
  { slug: "barnevernspedagog", title: "barnevernspedagog", say: ["barnevernspedagog", "barnevern", "barnevernet"], art: "social", what: "Du hjelper barn og familier som trenger støtte.", study: { words: ["barnevern"] }, ut: "barnevernspedagog",
    steps: [{ title: "Bachelor i barnevern", text: "Teori og praksis.", years: 3 }, { title: "Videre hvis du vil", text: "Fra 2031 må ledere i det kommunale barnevernet ha mastergrad eller annen relevant utdanning på samme nivå." }] },
  { slug: "laerer", title: "lærer", say: ["lærer", "grunnskolelærer", "adjunkt"], art: "teach", what: "Du underviser barn og unge, og ser hver enkelt elev.", study: { words: ["grunnskolelærer"] }, ut: "grunnskolelaerer",
    steps: [{ title: "Grunnskolelærerutdanning", text: "Femårig master, for 1.–7. eller 5.–10. trinn. Den gir tittelen lektor.", years: 5 }] },
  { slug: "lektor", title: "lektor", say: ["lektor"], art: "teach", what: "Du underviser på ungdomsskole eller videregående, i fagene du er spesialist på.", study: { words: ["lektor"] }, ut: "lektor",
    steps: [{ title: "Lektorutdanning for 8.–13. trinn", text: "Femårig master med fag og praksis.", years: 5 }], other: "Du kan også ta en master i et skolefag og legge til praktisk-pedagogisk utdanning (PPU) etterpå." },
  { slug: "barnehagelaerer", title: "barnehagelærer", say: ["barnehagelærer", "førskolelærer", "barnehage"], art: "teach", what: "Du leker, lærer og tar ansvar for barn i barnehagen.", study: { words: ["barnehagelærer"] }, ut: "barnehagelaerer",
    steps: [{ title: "Bachelor som barnehagelærer", text: "Tre år, med praksis i barnehage.", years: 3 }] },
  { slug: "politi", title: "politi", say: ["politi", "politibetjent", "politimann", "politikvinne", "etterforsker", "politiet"], art: "police", what: "Du forebygger og etterforsker kriminalitet, og hjelper folk når noe går galt.", study: { words: ["politiutdanning"] }, ut: "politi",
    steps: [{ title: "Politiutdanning", text: "Tre år ved Politihøgskolen, med fysiske tester og et praksisår. Søknadsfristen er 1. mars.", years: 3 }] },
  { slug: "advokat", title: "advokat", say: ["advokat", "advokater", "jurist", "forsvarer"], art: "law", what: "Du hjelper folk og bedrifter med juss, og fører saker i retten.", study: { words: ["rettsvitenskap", "jus"], not: ["økonomi", "politikk", "eiendomsmegling"] }, ut: "advokat",
    steps: [{ title: "Master i rettsvitenskap", text: "Vanligvis femårig. Enkelte steder kan du ta en bachelor i juss først, og en toårig master etterpå.", years: 5 }, { title: "Læretid", text: "Minst to år, vanligvis som advokatfullmektig.", years: 2 }, { title: "Advokatbevilling", text: "Du søker Tilsynsrådet for advokatvirksomhet." }] },
  { slug: "dommer", title: "dommer", say: ["dommer"], art: "law", what: "Du avgjør saker i domstolene.", study: { words: ["rettsvitenskap", "jus"], not: ["økonomi", "politikk", "eiendomsmegling"] }, ut: "dommer",
    steps: [{ title: "Master i rettsvitenskap", text: "Samme start som for advokater.", years: 5 }, { title: "Lang erfaring", text: "Normalt 10–15 år i andre juridiske jobber, for eksempel som advokat.", years: 10 }, { title: "Utnevnelse", text: "Du må være norsk statsborger og ha rent rulleblad." }] },
  { slug: "okonom", title: "økonom", say: ["økonom", "analytiker", "regnskapsfører"], art: "econ", what: "Du jobber med penger, tall og beslutninger i bedrifter og det offentlige.", study: { words: ["økonomi", "bedriftsøkonomi", "regnskap"] }, ut: "okonom",
    steps: [{ title: "Bachelor i økonomi og administrasjon", text: "Finnes ved de fleste universiteter og høgskoler.", years: 3 }, { title: "Videre hvis du vil", text: "En master gir flere muligheter, og fordypningene varierer fra sted til sted." }] },
  { slug: "sivilokonom", title: "siviløkonom", say: ["siviløkonom"], art: "econ", what: "Du er økonom med mastergrad, og tittelen er beskyttet.", study: { words: ["økonomi", "siviløkonom"] }, ut: "sivilokonom",
    steps: [{ title: "Bachelor i økonomi og administrasjon", text: "Grunnlaget for masteren. Noen steder er det femårige løp.", years: 3 }, { title: "Master i økonomi og administrasjon", text: "Gir tittelen siviløkonom.", years: 2 }] },
  { slug: "revisor", title: "revisor", say: ["revisor"], art: "econ", what: "Du kontrollerer at regnskapene til bedrifter stemmer.", study: { words: ["økonomi", "regnskap", "revisjon"] }, ut: "revisor",
    steps: [{ title: "Bachelor i økonomi og administrasjon", text: "Vanlig start.", years: 3 }, { title: "Master i regnskap og revisjon", text: "Kreves for å bli statsautorisert.", years: 2 }, { title: "Praksis", text: "Tre års variert revisjonspraksis.", years: 3 }] },
  { slug: "ingenior", title: "ingeniør", say: ["ingeniør", "ingeniører"], art: "machine", what: "Du bruker teknologi og realfag til å løse praktiske problemer.", study: { words: ["ingeniør"] }, ut: "ingenior",
    steps: [{ title: "Bachelor i ingeniørfag", text: "Tre år innen for eksempel bygg, data, elektro eller maskin.", years: 3 }] },
  { slug: "sivilingenior", title: "sivilingeniør", say: ["sivilingeniør", "siving"], art: "robot", what: "Du er ingeniør på masternivå og jobber med avansert teknologi.", study: { words: ["sivilingeniør", "siv"], minYrs: 5, tag: "Sivilingeniør" }, ut: "sivilingenior",
    steps: [{ title: "Femårig master i teknologi", text: "Du kan også ta en ingeniørbachelor først, og master etterpå.", years: 5 }] },
  { slug: "arkitekt", title: "arkitekt", say: ["arkitekt", "landskapsarkitekt"], art: "blueprint", what: "Du tegner bygg og steder folk skal leve i.", study: { words: ["arkitektur", "landskapsarkitektur"] }, ut: "arkitekt",
    steps: [{ title: "Master i arkitektur", text: "Fem år eller litt mer, ofte med opptaksprøve.", years: 5 }] },
  { slug: "utvikler", title: "programmerer", say: ["programmerer", "utvikler", "systemutvikler", "koder", "webutvikler", "dataingeniør", "appdeveloper"], art: "code", what: "Du lager programmene, appene og nettsidene vi bruker hver dag.", study: { words: ["informatikk", "programmering", "datateknologi", "dataingeniør", "data"], not: ["bioinformatikk"] }, ut: "systemutvikler",
    steps: [{ title: "Bachelor i informatikk eller dataingeniør", text: "Programmering, systemer og matematikk.", years: 3 }, { title: "Videre hvis du vil", text: "En master gir dypere kunnskap, men mange går rett i jobb." }] },
  { slug: "spillutvikler", title: "spillutvikler", say: ["spillutvikler", "spilldesigner", "spillprogrammerer", "lage spill", "game developer"], art: "game", what: "Du lager spill, fra idé og regler til kode og grafikk.", study: { words: ["spill", "spillteknologi", "spillkunst"] },
    steps: [{ title: "Bachelor i spillteknologi eller spillkunst", text: "Lag spill i team, og bygg opp en portefølje.", years: 3 }, { title: "Vis det du har laget", text: "I bransjen teller det du har laget mye." }] },
  { slug: "animator", title: "animatør", say: ["animatør", "3d-artist", "tegnefilm"], art: "flipbook", what: "Du får figurer og verdener til å leve på skjermen.", study: { words: ["animasjon"] }, ut: "animator",
    steps: [{ title: "Animasjonsstudium", text: "Finnes på høyskole og fagskole, i Norge og i utlandet. Du må ofte sende inn arbeidsprøver.", years: 3 }] },
  { slug: "regissor", title: "regissør", say: ["regissør", "filmskaper", "filmregissør", "filmfotograf"], art: "film", what: "Du leder arbeidet med å lage film eller TV.", study: { words: ["dokumentar", "film"], not: ["filmvitenskap", "litteratur"] }, ut: "regissor",
    steps: [{ title: "Film- eller TV-utdanning", text: "Regissører har ulik bakgrunn. Mange tar utdanning i film, regi eller drama, men noen er selvlærte.", years: 3 }, { title: "Lag film", text: "Erfaring og egne prosjekter betyr mye." }], other: "Den norske filmskolen på Lillehammer har egen regilinje, med eget opptak." },
  { slug: "skuespiller", title: "skuespiller", say: ["skuespiller", "skuespillerinne"], art: "stage", what: "Du spiller roller på scenen eller på film.", study: { words: ["skuespill", "teater"], not: ["teatervitenskap", "litteratur"] }, ut: "skuespiller",
    steps: [{ title: "Skuespillerutdanning", text: "Tilbys flere steder i Norge, og er ofte svært praktisk.", years: 3 }], other: "Mange folkehøgskoler har ettårige teaterlinjer, og det finnes skoler i utlandet." },
  { slug: "musiker", title: "musiker", say: ["musiker", "artist", "låtskriver", "produsent", "lydtekniker"], art: "music", what: "Du lever av å spille, skrive eller produsere musikk.", study: { words: ["musikk", "utøvende"], not: ["musikkvitenskap", "humaniora", "lærer"] }, ut: "musiker",
    steps: [{ title: "Musikkutdanning", text: "Alt fra korte kurs til lengre studier. Mange krever opptaksprøve.", years: 3 }] },
  { slug: "journalist", title: "journalist", say: ["journalist", "reporter", "programleder"], art: "news", what: "Du finner ut hva som skjedde, og forteller det så folk forstår.", study: { words: ["journalistikk", "fotojournalistikk"] }, ut: "journalist",
    steps: [{ title: "Bachelor i journalistikk", text: "Du lærer å skrive, filme og sjekke fakta, og er ute i praksis.", years: 3 }] },
  { slug: "designer", title: "designer", say: ["designer", "grafisk designer", "interaksjonsdesigner", "uxdesigner"], art: "pen", what: "Du former ting og skjermer så de virker og ser bra ut.", study: { words: ["design", "interaksjonsdesign", "mediedesign"], not: ["informatikk", "dentale", "elektronisk", "ingeniør", "lærer"] }, ut: "designer",
    steps: [{ title: "Bachelor i design", text: "Prosjekter og verksted. Du bygger opp en portefølje.", years: 3 }] },
  { slug: "kriminolog", title: "kriminolog", say: ["kriminolog"], art: "detective", what: "Du undersøker hvorfor kriminalitet oppstår, og hva samfunnet kan gjøre.", study: { words: ["kriminologi"] }, ut: "kriminolog",
    steps: [{ title: "Bachelor i kriminologi", text: "Samfunnsfag om lovbrudd og straff.", years: 3 }, { title: "Videre hvis du vil", text: "Mange tar også en master." }] },
  { slug: "geolog", title: "geolog", say: ["geolog", "geofysiker"], art: "volcano", what: "Du undersøker fjell, jord og det som skjer under bakken.", study: { words: ["geologi", "geofag", "geovitenskap"] }, ut: "geolog",
    steps: [{ title: "Bachelor i geologi", text: "Mye feltarbeid.", years: 3 }, { title: "Master", text: "Vanlig i dette yrket.", years: 2 }] },
  { slug: "biolog", title: "biolog", say: ["biolog", "marinbiolog"], art: "dna", what: "Du forsker på levende ting, fra celler til hele økosystemer.", study: { words: ["biologi"] }, ut: "biolog",
    steps: [{ title: "Bachelor i biologi", text: "Lab, feltarbeid og mye realfag.", years: 3 }, { title: "Master", text: "Vanlig for å jobbe som biolog.", years: 2 }] },
  { slug: "meteorolog", title: "meteorolog", say: ["meteorolog", "værvarsler"], art: "atom", what: "Du varsler været og forsker på klima.", study: { words: ["geofysikk", "meteorologi"] }, ut: "meteorolog",
    steps: [{ title: "Bachelor i realfag", text: "Geofag, fysikk eller matematikk.", years: 3 }, { title: "Master", text: "Helst med spesialisering i meteorologi.", years: 2 }] },
  { slug: "naturforvalter", title: "naturforvalter", say: ["naturforvalter", "skogforvalter", "naturoppsyn"], art: "forest", what: "Du passer på naturen og hvordan vi bruker den.", study: { words: ["naturforvaltning", "utmarksforvaltning", "skogfag"] }, ut: "naturforvalter",
    steps: [{ title: "Bachelor i naturforvaltning", text: "Mye feltarbeid.", years: 3 }] },
  { slug: "agronom", title: "agronom", say: ["agronom", "bonde", "gårdbruker"], art: "forest", what: "Du jobber med jord, planter og dyr i landbruket.", study: { words: ["agronomi", "landbruk", "husdyrvitenskap"] }, ut: "agronom",
    steps: [{ title: "Agronomi", text: "Kan tas både på videregående og på universitet eller høgskole.", years: 3 }] },
  { slug: "trener", title: "idrettstrener", say: ["trener", "idrettstrener", "fotballtrener", "personlig trener", "pt"], art: "sport", what: "Du får andre til å prestere bedre.", study: { words: ["idrett", "idrettsvitenskap", "idrettscoaching", "trening", "trenerrollen", "personlig"], not: ["lærer", "lektor"] }, ut: "idrettstrener",
    steps: [{ title: "Bachelor i idrett", text: "Ingen formell utdanning kreves, men studier gir et sterkt grunnlag.", years: 3 }, { title: "Trenerkurs", text: "På toppnivå krever de fleste idretter formell trenerutdanning fra forbundet." }] },
  { slug: "optiker", title: "optiker", say: ["optiker"], what: "Du undersøker syn og tilpasser briller og linser.", study: { words: ["optometri"] }, ut: "optiker",
    steps: [{ title: "Bachelor i optometri", text: "Bare ved Universitetet i Sørøst-Norge. Gir offentlig godkjenning.", years: 3 }] },
  { slug: "bibliotekar", title: "bibliotekar", say: ["bibliotekar"], what: "Du hjelper folk å finne kunnskap og gode bøker.", study: { words: ["bibliotek"] }, ut: "bibliotekar",
    steps: [{ title: "Bachelor i bibliotek- og informasjonsvitenskap", text: "Tittelen er ikke beskyttet, men de fleste har denne.", years: 3 }] },
  { slug: "kaptein", title: "kaptein", say: ["kaptein", "styrmann", "skipsfører", "sjømann", "skipsoffiser"], art: "ship", what: "Du fører skip og har ansvar for mannskapet og lasten.", study: { words: ["nautikk"] }, ut: "kaptein",
    steps: [{ title: "Bachelor i nautikk", text: "Tre til fire år. Fartstid og sertifikat kommer i tillegg.", years: 3 }, { title: "Fartstid", text: "Du jobber deg oppover om bord, fra styrmann til kaptein." }], other: "Du må ha helseerklæring, godt fargesyn og god hørsel. Du kan også gå veien gjennom videregående og fagskole som dekksoffiser." },
  { slug: "pilot", title: "pilot", say: ["pilot", "flyger", "flyvert"], art: "jet", what: "Du flyr passasjerer, last eller redningshelikopter.", ut: "pilot", steps: [],
    other: "Piloter utdannes hovedsakelig på flyskoler og i Forsvaret, ikke gjennom Samordna opptak. Du må være i god form, både fysisk og mentalt. Sjekk utdanning.no for hvilke veier som finnes." },
  { slug: "brannkonstabel", title: "brannkonstabel", say: ["brannkonstabel", "brannmann", "brannkvinne", "brannvesen"], art: "ambulance", what: "Du slukker branner og redder mennesker.", ut: "brannkonstabel", steps: [],
    other: "Du tar den toårige fagskolen ved Brann- og redningsskolen. Den søkes gjennom Samordna opptak for fagskole, med frist 1. mars. Studier i beredskap kan være et alternativ." },
  { slug: "kokk", title: "kokk", say: ["kokk", "kokker"], art: "plate", what: "Du lager mat på restauranter, hoteller og kantiner.", ut: "kokk", steps: [],
    other: "Veien går gjennom yrkesfag på videregående: to år på skole og to år i bedrift. Etterpå kan du ta mesterbrev, eller studere hotelledelse og reiseliv." },
];

const wordsOf = (s: string) => s.toLowerCase().split(/[^a-zæøå0-9-]+/).filter(Boolean);

/** Studies that lead to a job, from their name and length. */
export function leadsTo(c: Career, s: { name: string; yrs: number; tags?: string[] }) {
  if (!c.study) return false;
  const words = wordsOf(s.name);
  return (s.yrs >= (c.study.minYrs ?? 0)) && ((!!c.study.tag && !!s.tags?.includes(c.study.tag)) || words.some((w) => c.study!.words.some((k) => (k.length < 4 ? w === k : w.startsWith(k))))) && !words.some((w) => c.study!.not?.includes(w));
}

const FILLER = new Set("jeg vil ville bli blir kunne ha en et ei å som jobbe jobb med drømmer om ønsker studere yrke hvordan være og i på ved for".split(" "));

const close = (a: string, b: string) => {
  const room = b.length >= 12 ? 2 : b.length >= 5 ? 1 : 0;
  if (!room || Math.abs(a.length - b.length) > room) return false;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = row;
  }
  return prev[b.length] <= room;
};

/** Reads "jeg vil bli sykepleier" and "advokat". Plurals and typos are fine. */
export function findCareers(q: string) {
  const words = wordsOf(q).filter((w) => !FILLER.has(w));
  const joined = words.join(" ");
  if (!joined) return [];
  return CAREERS.filter((c) => c.say.some((s) => s.includes(" ")
    ? joined.includes(s)
    : words.some((w) => w === s || (s.length >= 4 && new RegExp(`^${s}(e|er|en|ene|n|r)?$`).test(w)) || (s.startsWith(w) && w.length >= 5 && s.length - w.length <= 4) || close(w, s)))).slice(0, 3);
}

export const searchWords = (q: string) => q.trim().toLowerCase().split(/\s+/).filter((w) => w && !FILLER.has(w));

export const careerBySlug = (slug: string) => CAREERS.find((c) => c.slug === slug);
export const careerByTitle = (title: string) => CAREERS.find((c) => c.title === title.toLowerCase() || c.say.includes(title.toLowerCase()));

export const totalYears = (c: Career) => c.steps.reduce((n, s) => n + (s.years ?? 0), 0);
