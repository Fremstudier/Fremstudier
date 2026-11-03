import type { ReqState } from "@/lib/data";

const PATHS: Record<ReqState, string> = {
  met: "M5 12.5l4.5 4.5L19 7.5",
  unmet: "M6 6l12 12M18 6L6 18",
  unk: "M9 9c0-1.7 1.3-3 3-3s3 1.2 3 2.8c0 2.4-3 2.4-3 5M12 18v.4",
};

// Always paired with a word: state is never shown by colour alone.
export function StateIcon({ state }: { state: ReqState }) {
  return (
    <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
      <path d={PATHS[state]} />
    </svg>
  );
}
