// Which 3D world opens when you go into an education group.
import type { WorldName } from "./worlds";

export const SECTION_WORLD: Record<string, WorldName> = {
  "Helse": "helse", "Omsorg og sosialt arbeid": "helse", "Lærer og pedagogikk": "laerer", "Teknologi og ingeniør": "teknologi", "IT og data": "it", "Realfag": "realfag",
  "Økonomi og ledelse": "okonomi", "Jus og politi": "jus", "Samfunn": "samfunn", "Språk og litteratur": "sprak", "Historie, religion og filosofi": "historie",
  "Kunst, musikk og scene": "kunst", "Film, medier og design": "film", "Idrett og friluftsliv": "idrett", "Natur, landbruk og hav": "natur", "Reiseliv": "reiseliv", "Fagskole": "fagskole",
};
