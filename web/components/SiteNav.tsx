"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { SiteMenu } from "./SiteMenu";

const NAV = [
  { href: "/", label: "Forside" },
  { href: "/utforsk", label: "Utforsk" },
  { href: "/usikker", label: "Usikker?" },
  { href: "/lagret", label: "Lagret" },
];

// Desktop only: on the phone these are in the menu instead, to keep the tab bar short.
const NAV_WIDE = [...NAV.slice(0, 3), { href: "/usa", label: "USA" }, ...NAV.slice(3), { href: "/forklart", label: "Forklart" }, { href: "/radgiver", label: "Rådgiver" }];

function useIsCurrent() {
  const pathname = usePathname();
  return (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
}

// Hides on scroll down, returns on scroll up.
function useHideOnScroll() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 160 && y > lastY + 4) setHidden(true);
      else if (y < lastY - 4 || y < 160) setHidden(false);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return hidden;
}


export function SiteHeader() {
  const isCurrent = useIsCurrent();
  const hidden = useHideOnScroll();
  return (
    <header className="top" data-hidden={hidden}>
      <div className="wrap">
        <Link href="/" className="brand" aria-label="Frem, til forsiden">
          <Logo />
        </Link>
        <ul className="nav">
          {NAV_WIDE.map((n) => (
            <li key={n.href}>
              <Link href={n.href} aria-current={isCurrent(n.href) ? "page" : undefined}>
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <SiteMenu />
      </div>
    </header>
  );
}

export function TabBar() {
  const isCurrent = useIsCurrent();
  return (
    <nav className="tabbar" aria-label="Hovedmeny">
      {NAV.map((n) => (
        <Link key={n.href} href={n.href} aria-current={isCurrent(n.href) ? "page" : undefined}>
          {n.label}
        </Link>
      ))}
    </nav>
  );
}
