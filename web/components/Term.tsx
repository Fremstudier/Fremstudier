import Link from "next/link";
import type { ReactNode } from "react";

/** A word that has an explanation: links to it on the guide page. */
export function Term({ to, children }: { to: string; children: ReactNode }) {
  return <Link className="term" href={`/forklart#${to}`}>{children}</Link>;
}
