import "server-only";

// The AI that answers on "Usikker?". Off until ANTHROPIC_API_KEY is set, and then the
// word-matching program in lib/advisor answers alone, as before.
export const AI_ON = Boolean(process.env.ANTHROPIC_API_KEY);
export const AI_MODEL = process.env.FREM_AI_MODEL || "claude-haiku-5-5";
export const AI_URL = `${process.env.ANTHROPIC_BASE_URL || "https://api.anthropic.com"}/v1/messages`;
