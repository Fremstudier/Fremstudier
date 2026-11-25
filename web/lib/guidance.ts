import type { Source } from "./data";

// Free public career guidance, from Karriereveiledning.no's own pages.
export const GUIDANCE_CHECKED = "25.11.2026";
export const GUIDANCE = { contact: "https://karriereveiledning.no/kontakt-karriereveileder", list: "https://karriereveiledning.no/karrierevalg/karrieresenter-i-norge", phone: "23 50 61 95" };

export const CAREER_CENTRES: (Source & { county: string })[] = [
  { county: "Agder", label: "Karriere Agder", url: "https://agderfk.no/vare-tjenester/skole-og-opplaring/tilbud-for-voksne/karriereveiledning-karriere-agder/" },
  { county: "Akershus", label: "Karriereveiledning i Akershus", url: "https://afk.no/tjenester/skole-og-opplaring/karriereveiledning/" },
  { county: "Buskerud", label: "Karriereveiledning i Buskerud", url: "https://bfk.no/karrierebuskerud" },
  { county: "Finnmark", label: "Karriere Finnmark", url: "https://karriere.ffk.no/" },
  { county: "Innlandet", label: "Karriere Innlandet", url: "https://www.karriereinnlandet.no/" },
  { county: "Møre og Romsdal", label: "Karriere Møre og Romsdal", url: "https://mrfylke.no/tenester/skole-og-opplaring/karriererettleiing/" },
  { county: "Nordland", label: "Karriere Nordland", url: "https://www.karrierenordland.no/" },
  { county: "Oslo", label: "Karriere Oslo", url: "https://karriere.oslo.no/" },
  { county: "Rogaland", label: "Karrieresenter Rogaland", url: "https://www.rogfk.no/vare-tjenester/skole-og-utdanning/karriereveiledning/" },
  { county: "Telemark", label: "Karrieresenter Telemark", url: "https://www.telemarkfylke.no/no/meny/tjenester/opplaring-og-folkehelse/karrieresenter/" },
  { county: "Troms", label: "Karriere Troms", url: "https://www.karrieretroms.no/" },
  { county: "Trøndelag", label: "Karrieresenteret Trøndelag", url: "https://karrieretrondelag.no/" },
  { county: "Vestfold", label: "Karriere- og kompetansesenteret Vestfold", url: "https://www.vestfoldfylke.no/no/meny/tjenester/opplaring/opplaring-for-voksne/karriere/" },
  { county: "Vestland", label: "Karriere Vestland", url: "https://www.vestlandfylke.no/utdanning-og-karriere/karriere-vestland/" },
  { county: "Østfold", label: "Karriere Østfold", url: "https://karriereostfold.no/" },
];
