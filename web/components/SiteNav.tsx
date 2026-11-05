"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Logo } from "./Logo";

const NAV = [
  { href: "/", label: "Forside" },
  { href: "/utforsk", label: "Utforsk" },
  { href: "/inspirasjon", label: "Inspirasjon" },
  { href: "/idrett", label: "Idrett" },
  { href: "/lagret", label: "Lagret" },
];

// Desktop only: the phone's tab bar holds five, and these two are in the footer there.
const NAV_WIDE = [...NAV, { href: "/forklart", label: "Forklart" }, { href: "/radgiver", label: "Rådgiver" }];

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

const DARK_QUERY = "(prefers-color-scheme: dark)";
const subscribeToScheme = (cb: () => void) => {
  const mq = window.matchMedia(DARK_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

function ThemeToggle() {
  const systemDark = useSyncExternalStore(subscribeToScheme, () => window.matchMedia(DARK_QUERY).matches, () => false);
  const [override, setOverride] = useState<boolean | null>(null);
  const dark = override ?? systemDark;
  const toggle = () => {
    document.documentElement.setAttribute("data-theme", dark ? "light" : "dark");
    setOverride(!dark);
  };
  return (
    <button className="link-btn" type="button" onClick={toggle}>
      {dark ? "Lys modus" : "Mørk modus"}
    </button>
  );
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
        <ThemeToggle />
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
