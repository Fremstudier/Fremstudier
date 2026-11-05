// Presentations a school has paid for. Always labelled on the page, and they never
// touch the order of any list. Keyed by school id.
export type Profile = { text: string; url?: string; label?: string };

export const PROFILES: Record<string, Profile> = {};
