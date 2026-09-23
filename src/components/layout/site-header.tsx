"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { ANALYTICS_EVENTS, track } from "@/lib/analytics/events";
import { NAV_LINKS } from "@/lib/constants";

export function SiteHeader({ floating = false }: { floating?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      )
        setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [menuOpen]);
  return (
    <header className={`evi-site-header${floating ? " evi-header-floating" : ""}`} ref={headerRef}>
      <div className="evi-nav">
        <Link
          href="/"
          aria-label="evi – zur Startseite"
          className="evi-nav-logo"
        >
          <Logo priority />
        </Link>
        <nav className="evi-desktop-nav" aria-label="Hauptnavigation">
          <Link href="/#so-funktioniert">So funktioniert evi</Link>
          <Link href="/#warum-evi">Unsere Mission</Link>
          <Link href="/#forschung">Forschung & Partner</Link>
        </nav>
        <Link
          href="/#early-access"
          className="evi-nav-cta"
          onClick={() => {
            void track(ANALYTICS_EVENTS.navbarEarlyAccessClick);
            setMenuOpen(false);
          }}
        >
          Early Access
        </Link>
        <button
          ref={toggleRef}
          type="button"
          className="evi-menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          aria-label={menuOpen ? "Menü schließen" : "Menü öffnen"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
        </button>
        {menuOpen ? (
          <nav
            id="site-menu"
            className="evi-mobile-nav"
            aria-label="Mobile Hauptnavigation"
          >
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} onClick={() => setMenuOpen(false)}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/akute-hilfe" onClick={() => setMenuOpen(false)}>
                  Akute Hilfe
                </Link>
              </li>
            </ul>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
