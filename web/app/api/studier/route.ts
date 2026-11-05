import { programById, uniById } from "@/lib/catalog";
import { cutoffTrend, firstPerPlace, fmtGrade, priceOf } from "@/lib/data";
import { reqText } from "@/lib/requirements";

// Compare data for saved studies. The browser sends only study ids, which are
// public catalogue keys; nothing about the visitor is sent or kept.
export async function GET(req: Request) {
  const ids = (new URL(req.url).searchParams.get("ids") ?? "").split(",").filter(Boolean).slice(0, 12);
  const rows = ids.flatMap((id) => {
    const p = programById(id);
    if (!p) return [];
    const u = uniById(p.uni);
    const trend = cutoffTrend(p.hist);
    return [{
      id: p.id, name: p.name, uniName: u.name, place: p.loc ?? u.city, country: u.country,
      degree: `${p.deg}, ${p.yrs} år`, field: p.field,
      cutoff: u.country === "USA" ? "Ingen fast grense" : p.points === undefined ? "Ikke oppgitt" : p.points === 0 ? "Alle kom inn" : fmtGrade(p.points),
      cutoffOrd: p.pointsOrd ? fmtGrade(p.pointsOrd) : null,
      trend: trend && `${trend.change > 0 ? "+" : ""}${fmtGrade(trend.change)} poeng siden ${trend.from}`,
      firstPer: firstPerPlace(p.apps) !== undefined ? fmtGrade(firstPerPlace(p.apps)!) : null,
      req: u.country === "USA" ? "Skolen vurderer hele søknaden" : reqText(p.reqCode) ?? "Generell studiekompetanse",
      deadline: p.deadline ?? u.deadline,
      price: priceOf(p, u),
      places: p.places ?? null,
      done: p.done !== undefined ? `${p.done} %` : null,
    }];
  });
  return Response.json(rows);
}
