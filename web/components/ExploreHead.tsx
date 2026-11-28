"use client";

import { useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import { THEMES } from "@/lib/data";

// From a category on the home page, the category itself is the heading and its studies follow
// straight after. Otherwise the usual heading for choosing an education.
export function ExploreHead({ children }: { children: ReactNode }) {
  const slug = useSearchParams().get("tema");
  const theme = THEMES.find((t) => t.slug === slug);
  if (theme) {
    return (
      <header className="page-head theme-head">
        <h1 className="d2">{theme.title}</h1>
        <p className="sub">{theme.text}</p>
      </header>
    );
  }
  return <>{children}</>;
}
