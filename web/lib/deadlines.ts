// Next application deadline as a calendar date, for the "add to calendar" button.
// Norway: Samordna opptak's ordinary deadline is 15 April (early admission 1 March).
// US: the schools' own deadlines for autumn 2027, checked 03.11.2026.
const US: Record<string, string> = { ucla: "2026-11-30", utexas: "2026-12-01", uw: "2026-11-15" };

export function deadlineDate(uni: string, label: string): string | null {
  if (US[uni]) return US[uni];
  if (label.startsWith("1. mars")) return "2027-03-01";
  if (label.startsWith("15. april")) return "2027-04-15";
  return null;
}
