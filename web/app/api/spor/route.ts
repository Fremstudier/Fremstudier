import { needsHuman } from "@/lib/advisor";
import { ask, type Turn } from "@/lib/agent";
import { AI_ON } from "@/lib/ai";

export const maxDuration = 30;

// Questions for the AI. What is written here is passed on to get an answer and then dropped:
// nothing is saved or logged by Frem, not even when something fails.
const PER_VISITOR = 20, PER_ALL = 600, WINDOW = 10 * 60_000;
const seen = new Map<string, { n: number; until: number }>();

/** A brake for each server. The hard ceiling on cost is the spend limit in the Anthropic console. */
function tooMany(key: string, max: number) {
  const now = Date.now();
  if (seen.size > 5000) for (const [k, v] of seen) if (v.until < now) seen.delete(k);
  const had = seen.get(key);
  if (!had || had.until < now) { seen.set(key, { n: 1, until: now + WINDOW }); return false; }
  had.n += 1;
  return had.n > max;
}

/** Contact details have no use here, so they are taken out before anything is sent on. */
const scrub = (s: string) => s
  .replace(/[^\s@]+@[^\s@]+\.[^\s@]+/g, "[e-post fjernet]")
  .replace(/(?<!\d)\d{6}\s?\d{5}(?!\d)/g, "[nummer fjernet]")
  .replace(/(?<!\d)(?:\+47\s?)?[2-9]\d(?:\s?\d){6}(?!\d)/g, "[nummer fjernet]");

const no = (status: number) => Response.json({ error: true }, { status, headers: { "cache-control": "no-store" } });

export async function POST(req: Request) {
  if (!AI_ON) return no(404);
  const origin = req.headers.get("origin");
  if (!origin || new URL(origin).host !== req.headers.get("host")) return no(403);
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "ukjent";
  if (tooMany(ip, PER_VISITOR) || tooMany("alle", PER_ALL)) return no(429);

  let turns: Turn[];
  try {
    const raw = await req.text();
    if (raw.length > 12_000) return no(413);
    const body = JSON.parse(raw) as { turns?: unknown };
    if (!Array.isArray(body.turns)) return no(400);
    turns = body.turns.slice(-9).flatMap((t: { from?: unknown; text?: unknown } | null): Turn[] =>
      t && (t.from === "you" || t.from === "frem") && typeof t.text === "string" && t.text.trim() ? [{ from: t.from, text: scrub(t.text.slice(0, t.from === "you" ? 300 : 900)) }] : []);
  } catch { return no(400); }
  while (turns[0]?.from === "frem") turns.shift();
  const last = turns[turns.length - 1];
  if (!last || last.from !== "you") return no(400);
  // Someone in a hard place gets the fixed answer with phone numbers, in the browser.
  if (needsHuman(last.text)) return no(422);

  try {
    const answer = await ask(turns);
    return answer ? Response.json(answer, { headers: { "cache-control": "no-store" } }) : no(502);
  } catch (e) {
    console.error("KI-svar feilet:", e instanceof Error ? e.message : "ukjent");
    return no(502);
  }
}
