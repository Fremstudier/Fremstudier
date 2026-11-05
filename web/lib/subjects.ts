// What a study is actually about, read from its name. Written by Frem as general
// facts about the subject, not the school's own words, and labelled that way on the
// page. First match wins, so the narrow subjects come before the broad ones.
export type Subject = { key: string; words: string[]; not?: string[]; hook: string; jobs: string[] };

export const SUBJECTS: Subject[] = [
  { key: "teach", words: ["lærer", "lektor", "barnehagelærer", "grunnskolelærer", "yrkesfaglærer"], hook: "Du lærer å undervise, og å se hver enkelt elev.", jobs: ["Lærer", "Lektor", "Rektor"] },
  { key: "ship", words: ["nautikk", "skipsfart", "skipsingeniør", "marinteknikk", "marinteknisk"], hook: "Du lærer alt om skip og sjøfart, fra navigasjon og vær til teknikken om bord.", jobs: ["Styrmann", "Kaptein", "Los", "Skipsingeniør"] },
  { key: "fish", words: ["havbruk", "akvakultur", "fiskeri", "fiskehelse"], hook: "Du lærer hvordan fisk lever, vokser og holder seg frisk, i en av Norges største eksportnæringer.", jobs: ["Fiskehelsebiolog", "Driftsleder i oppdrett", "Rådgiver i sjømatnæringen"] },
  { key: "vet", words: ["veterinær", "dyrepleie", "husdyr"], hook: "Du lærer å forstå, behandle og ta vare på dyr, fra kjæledyr til dyr i landbruket.", jobs: ["Veterinær", "Dyrepleier", "Inspektør i Mattilsynet"] },
  { key: "ambulance", words: ["paramedisin", "ambulanse"], hook: "Du lærer å ta raske avgjørelser og redde liv før pasienten kommer til sykehuset.", jobs: ["Paramedisiner", "Ambulansearbeider", "Operatør på AMK-sentral"] },
  { key: "heart", words: ["sykepleie", "jordmor"], hook: "Du lærer å ta vare på mennesker når de er på sitt mest sårbare, med både medisinsk kunnskap og omsorg.", jobs: ["Sykepleier", "Helsesykepleier", "Intensivsykepleier"] },
  { key: "doctor", words: ["medisin"], not: ["teknologi", "ingeniør"], hook: "Du lærer hvordan kroppen virker, hvordan sykdom oppstår, og hvordan den behandles.", jobs: ["Lege", "Fastlege", "Kirurg", "Medisinsk forsker"] },
  { key: "tooth", words: ["odontologi", "tannlege", "tannpleie"], hook: "Du lærer å forebygge og behandle sykdommer i tenner og munn, med fine håndgrep og mye pasientkontakt.", jobs: ["Tannlege", "Tannpleier", "Kjeveortoped"] },
  { key: "pills", words: ["farmasi", "reseptar"], hook: "Du lærer hvordan legemidler virker i kroppen, og hvordan de brukes trygt.", jobs: ["Farmasøyt", "Apoteker", "Legemiddelforsker"] },
  { key: "runner", words: ["fysioterapi"], hook: "Du lærer hvordan kroppen beveger seg, og hjelper folk tilbake etter skader og sykdom.", jobs: ["Fysioterapeut", "Manuellterapeut", "Idrettsfysioterapeut"] },
  { key: "police", words: ["politiutdanning"], hook: "Du lærer å forebygge og etterforske kriminalitet, og å hjelpe folk når noe går galt.", jobs: ["Politibetjent", "Etterforsker", "Patruljeleder"] },
  { key: "detective", words: ["kriminologi", "samfunnssikkerhet"], hook: "Du undersøker hva som truer samfunnet, hvorfor det skjer, og hva vi kan gjøre med det.", jobs: ["Rådgiver i politiet", "Beredskapsrådgiver", "Forsker"] },
  { key: "flipbook", words: ["animasjon"], hook: "Du lærer å få tegninger og figurer til å leve, bilde for bilde.", jobs: ["Animatør", "3D-artist", "Storyboard-tegner"] },
  { key: "game", words: ["spill", "spillteknologi", "spillkunst"], hook: "Du lærer å lage spill, fra idé og regler til kode og grafikk.", jobs: ["Spillutvikler", "Spilldesigner", "Teknisk artist"] },
  { key: "film", words: ["film", "dokumentar"], not: ["filmvitenskap", "litteratur", "bibliotek", "arkiv"], hook: "Du lærer å fortelle historier med kamera, lys, lyd og klipp.", jobs: ["Regissør", "Filmfotograf", "Klipper", "Produsent"] },
  { key: "stage", words: ["skuespill", "teater", "drama", "scenekunst"], not: ["teatervitenskap", "litteratur"], hook: "Du lærer å stå på scenen, eller å skape det som skjer der.", jobs: ["Skuespiller", "Regissør", "Dramapedagog"] },
  { key: "music", words: ["musikk", "utøvende"], not: ["musikkterapi", "musikkvitenskap", "humaniora"], hook: "Du øver, skaper og lærer hvordan musikk blir til.", jobs: ["Musiker", "Lydprodusent", "Komponist"] },
  { key: "news", words: ["journalistikk", "fotojournalistikk"], hook: "Du lærer å finne ut hva som faktisk skjedde, og å fortelle det så folk forstår.", jobs: ["Journalist", "Fotojournalist", "Programleder", "Redaktør"] },
  { key: "blueprint", words: ["arkitektur", "landskapsarkitektur", "byplanlegging"], hook: "Du lærer å tegne bygg og steder folk skal leve livene sine i.", jobs: ["Arkitekt", "Landskapsarkitekt", "Byplanlegger"] },
  { key: "pen", words: ["design", "interaksjonsdesign", "mediedesign"], not: ["informatikk", "dentale", "elektronisk"], hook: "Du lærer å forme ting og skjermer slik at de både virker og ser bra ut.", jobs: ["Designer", "Interaksjonsdesigner", "Grafisk designer"] },
  { key: "robot", words: ["robotikk", "kybernetikk", "automatisering", "automasjon", "mekatronikk"], hook: "Du lærer å få maskiner til å sanse, tenke og bevege seg selv.", jobs: ["Robotingeniør", "Automasjonsingeniør", "Systemutvikler"] },
  { key: "neural", words: ["kunstig", "maskinlæring", "datavitenskap"], hook: "Du lærer hvordan maskiner lærer av data, og hvordan du bygger dem.", jobs: ["KI-utvikler", "Dataforsker", "Maskinlæringsingeniør"] },
  { key: "lock", words: ["cybersikkerhet", "datasikkerhet"], hook: "Du lærer å finne svakhetene før andre gjør det, og å beskytte systemene vi alle er avhengige av.", jobs: ["Sikkerhetsanalytiker", "Sikkerhetsrådgiver", "Penetrasjonstester"] },
  { key: "jet", words: ["flyingeniør", "luftfart"], hook: "Du lærer hvordan fly er bygd, og hvordan de holdes trygge i lufta.", jobs: ["Flyingeniør", "Vedlikeholdsleder i flyselskap", "Luftfartsrådgiver"] },
  { key: "rocket", words: ["romfysikk", "astronomi", "astrofysikk"], hook: "Du lærer hva som skjer der ute, fra nordlys og solstormer til fjerne galakser.", jobs: ["Romforsker", "Astrofysiker", "Dataanalytiker"] },
  { key: "volcano", words: ["geologi", "ingeniørgeologi", "geofag", "geovitenskap", "geofysikk", "petroleum"], hook: "Du leser jordas historie i fjell og stein, og finner ut hva som skjer under føttene våre.", jobs: ["Geolog", "Geofysiker", "Rådgiver i energi og miljø"] },
  { key: "tent", words: ["friluftsliv", "friluftslivveiledning", "naturguide", "naturguiding", "naturveiledning"], hook: "Du lærer å lede og trygge andre ute, i all slags vær.", jobs: ["Naturguide", "Friluftslivveileder", "Leder i reiselivet"] },
  { key: "forest", words: ["skogfag", "skogbruk", "naturforvaltning", "utmarksforvaltning", "økologi"], hook: "Du lærer hvordan naturen henger sammen, og hvordan vi tar vare på den.", jobs: ["Naturforvalter", "Skogbruksleder", "Rådgiver i kommunen"] },
  { key: "turbine", words: ["energi", "fornybar", "klima", "miljø", "miljøfysikk"], not: ["miljøterapi"], hook: "Du jobber med det som skal drive verden framover uten å ødelegge klimaet.", jobs: ["Energirådgiver", "Klimarådgiver", "Miljøkoordinator"] },
  { key: "crane", words: ["bygg", "anlegg"], not: ["tradisjonelt"], hook: "Du lærer å planlegge og bygge det som skal stå i hundre år.", jobs: ["Byggingeniør", "Prosjektleder", "Rådgivende ingeniør"] },
  { key: "circuit", words: ["elektro", "elektronikk", "kraftsystem"], hook: "Du lærer hvordan strøm og signaler får alt fra mobiler til kraftnett til å virke.", jobs: ["Elektroingeniør", "Elektronikkutvikler", "Kraftsystemingeniør"] },
  { key: "atom", words: ["kvanteteknologi", "fysikk", "kvante"], hook: "Du lærer reglene hele universet følger, fra de minste partiklene og oppover.", jobs: ["Fysiker", "Forsker", "Dataanalytiker"] },
  { key: "flask", words: ["kjemi", "materialteknologi"], hook: "Du lærer hva stoffer er laget av, og hvordan de kan bli til noe nytt.", jobs: ["Kjemiker", "Laboratorieingeniør", "Prosessingeniør"] },
  { key: "dna", words: ["biologi", "bioteknologi", "bioingeniør", "molekylærbiologi", "biovitenskap", "biomedisin"], hook: "Du lærer hvordan livet virker, fra DNA og celler til hele økosystemer.", jobs: ["Biolog", "Bioingeniør", "Forsker"] },
  { key: "graph", words: ["matematikk", "statistikk"], hook: "Du lærer å tenke skarpt og finne mønstre, i tall som styrer alt fra vær til økonomi.", jobs: ["Matematiker", "Dataanalytiker", "Aktuar"] },
  { key: "sport", words: ["idrett", "idrettsvitenskap", "idrettscoaching", "trening", "trener", "trenerrollen", "personlig"], hook: "Du lærer hvordan kroppen presterer, og hvordan du får andre til å bli bedre.", jobs: ["Trener", "Treningsveileder", "Idrettsleder"] },
  { key: "plate", words: ["ernæring", "matvitenskap"], hook: "Du lærer hva maten gjør med kroppen, og hvordan den blir trygg og god.", jobs: ["Ernæringsfysiolog", "Produktutvikler i matbransjen", "Ernæringsrådgiver"] },
  { key: "psych", words: ["psykologi", "organisasjonspsykologi"], hook: "Du lærer hvorfor folk tenker, føler og gjør som de gjør.", jobs: ["Psykolog, med profesjonsstudiet", "HR-rådgiver", "Forsker"] },
  { key: "law", words: ["rettsvitenskap", "jus"], not: ["økonomi", "politikk", "eiendomsmegling"], hook: "Du lærer å tenke som en jurist: finne reglene, veie argumentene og ta stilling.", jobs: ["Advokat", "Dommer", "Jurist i offentlig sektor"] },
  { key: "social", words: ["barnevern", "sosialt", "vernepleie"], hook: "Du lærer å stå ved siden av mennesker og familier som trenger hjelp.", jobs: ["Barnevernspedagog", "Sosionom", "Vernepleier"] },
  { key: "econ", words: ["økonomi", "bedriftsøkonomi", "samfunnsøkonomi", "revisjon", "regnskap", "finans"], hook: "Du lærer hvordan penger, bedrifter og markeder virker.", jobs: ["Økonom", "Revisor", "Analytiker"] },
  { key: "machine", words: ["maskin"], hook: "Du lærer å konstruere alt som beveger seg, fra små deler til store maskiner.", jobs: ["Maskiningeniør", "Produktutvikler", "Prosjektleder"] },
  { key: "code", words: ["informatikk", "data", "programmering", "software"], hook: "Du lærer å få datamaskiner til å løse ekte problemer.", jobs: ["Programmerer", "Systemutvikler", "IT-konsulent"] },
];

export function subjectOf(name: string) {
  const words = name.toLowerCase().split(/[^a-zæøå]+/);
  return SUBJECTS.find((s) => words.some((w) => s.words.some((k) => w.startsWith(k))) && !words.some((w) => s.not?.includes(w)));
}
