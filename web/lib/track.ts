// Counts events without knowing who did them. Does nothing unless the optional
// analytics in components/Analytics.tsx is switched on, and never takes personal data.
type Plausible = (name: string, options?: { props: Record<string, string> }) => void;

export function track(name: string, props?: Record<string, string>) {
  const fn = (window as unknown as { plausible?: Plausible }).plausible;
  if (fn) fn(name, props ? { props } : undefined);
}
