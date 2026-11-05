// College sport: real facts with sources. The agent catalogue only shows
// agents Frem has checked and approved; candidates stay hidden until then.

import type { Source } from "./data";

export const SPORT_CHECKED = "03.11.2026";

export type Team = { sport: string; gender: "Herrer" | "Damer" | "Begge"; slug: string };

export type SportSchool = {
  uni: string;
  division: string;
  conference: string;
  site: string;
  teams: Team[];
  sources: Source[];
};

// Norwegian names for the sports, keyed by the athletics sites' URL slugs.
const T = (sport: string, gender: Team["gender"], slug: string): Team => ({ sport, gender, slug });

export const SPORT_SCHOOLS: SportSchool[] = [
  {
    uni: "ucla", division: "NCAA Division I", conference: "Big Ten", site: "https://uclabruins.com",
    teams: [
      T("Baseball", "Herrer", "baseball"), T("Basketball", "Begge", "basketball"), T("Terrengløp", "Begge", "cross-country"),
      T("Amerikansk fotball", "Herrer", "football"), T("Golf", "Begge", "golf"), T("Fotball", "Begge", "soccer"),
      T("Tennis", "Begge", "tennis"), T("Friidrett", "Begge", "track-and-field"), T("Volleyball", "Begge", "volleyball"),
      T("Vannpolo", "Begge", "water-polo"), T("Sandvolleyball", "Damer", "beach-volleyball"), T("Turn", "Damer", "gymnastics"),
      T("Roing", "Damer", "rowing"), T("Softball", "Damer", "softball"), T("Svømming og stup", "Damer", "swimming-and-diving"),
    ],
    sources: [{ label: "UCLA Athletics", url: "https://uclabruins.com/" }],
  },
  {
    uni: "utexas", division: "NCAA Division I", conference: "SEC", site: "https://texaslonghorns.com",
    teams: [
      T("Baseball", "Herrer", "baseball"), T("Basketball", "Begge", "basketball"), T("Amerikansk fotball", "Herrer", "football"),
      T("Golf", "Begge", "golf"), T("Svømming og stup", "Begge", "swimming-and-diving"), T("Tennis", "Begge", "tennis"),
      T("Friidrett og terrengløp", "Begge", "track-and-field"), T("Sandvolleyball", "Damer", "beach-volleyball"),
      T("Roing", "Damer", "rowing"), T("Fotball", "Damer", "soccer"), T("Softball", "Damer", "softball"),
      T("Volleyball", "Damer", "volleyball"),
    ],
    sources: [{ label: "Texas Longhorns Athletics", url: "https://texaslonghorns.com/" }],
  },
  {
    uni: "uw", division: "NCAA Division I", conference: "Big Ten", site: "https://gohuskies.com",
    teams: [
      T("Baseball", "Herrer", "baseball"), T("Basketball", "Begge", "basketball"), T("Terrengløp", "Begge", "cross-country"),
      T("Amerikansk fotball", "Herrer", "football"), T("Golf", "Begge", "golf"), T("Roing", "Begge", "rowing"),
      T("Fotball", "Begge", "soccer"), T("Tennis", "Begge", "tennis"), T("Friidrett", "Begge", "track-and-field"),
      T("Sandvolleyball", "Damer", "beach-volleyball"), T("Turn", "Damer", "gymnastics"), T("Softball", "Damer", "softball"),
      T("Volleyball", "Damer", "volleyball"),
    ],
    sources: [{ label: "Washington Huskies Athletics", url: "https://gohuskies.com/" }],
  },
];

export const sportSchoolOf = (uni: string) => SPORT_SCHOOLS.find((s) => s.uni === uni);

/** Every sport offered by at least one pilot school, A–Å. */
export const ALL_SPORTS = [...new Set(SPORT_SCHOOLS.flatMap((s) => s.teams.map((t) => t.sport)))].sort((a, b) => a.localeCompare(b, "nb"));

export const SPORT_SOURCES: Record<string, Source> = {
  ncaaIntl: { label: "NCAA, krav for internasjonale utøvere", url: "https://www.ncaa.org/eligibility-center/initial-eligibility-requirements/international-student-athletes/" },
  ncaaScholarships: { label: "NCAA, stipend", url: "https://www.ncaa.org/student-athletes/scholarships-and-grants/" },
  ncaaD3: { label: "NCAA Division III", url: "https://www.ncaa.org/eligibility-center/initial-eligibility-requirements/division-iii/" },
  ncaaGuide: { label: "NCAA Guide for the College-Bound Student-Athlete 2026–27", url: "http://fs.ncaa.org/Docs/eligibility_center/Student_Resources/CBSA.pdf" },
  naiaIntl: { label: "NAIA, internasjonale studenter", url: "https://www.naia.org/student-athletes/prospective/international-students/" },
  educationUsa: { label: "EducationUSA Norge, idrettsstipend", url: "https://education.usa.no/idrettsstipend/" },
};

export type Agent = {
  name: string;
  based: string;
  url: string;
  sports: string;
  price: string;
  approved: boolean;
};

// Candidates found 03.11.2026. None is approved yet: the user decides who is
// listed, after price, contract and references are checked.
export const AGENTS: Agent[] = [
  { name: "College Scholarships USA (CSUSA)", based: "Norge", url: "https://collegescholarshipsusa.com/no", sports: "Fotball, golf, friidrett, tennis, svømming m.fl.", price: "Ikke kontrollert", approved: false },
  { name: "StudBud", based: "Norden", url: "https://studbud.org/nb/", sports: "Flere idretter", price: "Ikke kontrollert", approved: false },
  { name: "NSSA", based: "Danmark", url: "https://www.nssa.dk/", sports: "Flere idretter", price: "Ikke kontrollert", approved: false },
];

export const APPROVED_AGENTS = AGENTS.filter((a) => a.approved).sort((a, b) => a.name.localeCompare(b.name, "nb"));
