"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

const LINKS = [
  { href: "/forklart", label: "Slik fungerer opptak" },
  { href: "/yrke", label: "Yrker" },
  { href: "/universitet", label: "Alle skolene" },
  { href: "/usa", label: "Studere i USA" },
  { href: "/hjelp", label: "Flere som kan hjelpe" },
  { href: "/foresatte", label: "For foresatte" },
  { href: "/radgiver", label: "For rådgivere" },
  { href: "/for-skoler", label: "For skoler" },
  { href: "/om", label: "Om Frem" },
];

// Everything that does not fit in the bars. A native dialog keeps focus inside,
// closes on Escape and gives focus back to the button.
export function SiteMenu() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const show = () => {
    dialog.current?.showModal();
    setOpen(true);
  };
  const close = () => dialog.current?.close();
  const current = (href: string) => (pathname === href || pathname.startsWith(href + "/") ? "page" : undefined);

  return (
    <>
      <button className="menu-btn" type="button" aria-label="Meny" aria-haspopup="dialog" aria-expanded={open} onClick={show}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
      </button>
      <dialog
        ref={dialog}
        className="menu"
        aria-label="Meny"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="menu-panel">
          <button className="menu-btn menu-close" type="button" aria-label="Lukk menyen" onClick={close}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
          <nav aria-label="Flere sider">
            <ul className="menu-list">
              {LINKS.map((l) => (
                <li key={l.href}><Link href={l.href} aria-current={current(l.href)} onClick={close}>{l.label}</Link></li>
              ))}
            </ul>
          </nav>
          <Link className="btn menu-contact" href="/kontakt" onClick={close}>Kontakt oss</Link>
          <p className="menu-small">
            <Link href="/personvern" onClick={close}>Personvern</Link>
            <Link href="/vilkar" onClick={close}>Vilkår</Link>
            <a className="menu-social" href="https://www.instagram.com/fremstudier.no/" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></svg>
              <span>Instagram</span>
            </a>
          </p>
        </div>
      </dialog>
    </>
  );
}
