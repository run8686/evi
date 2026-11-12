"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { ANALYTICS_EVENTS, track } from "@/lib/analytics/events";
import { NAV_LINKS } from "@/lib/constants";

/** The four destinations that get a slot in the desktop bar. */
const DESKTOP_LINKS = [
  { href: "/#themen", label: "Wobei evi begleitet" },
  { href: "/#so-funktioniert", label: "So funktioniert evi" },
  { href: "/#faq", label: "FAQ" },
  { href: "/frag-evi", label: "Frag evi" },
] as const;

/**
 * Sticky translucent bar: logo left, links centred, Early Access pill and the
 * acute-help link on the right. Below 1024px the links collapse into a
 * full-width sheet that opens under the bar.
 */
export function SiteHeader() {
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
    <header className="lp-header" ref={headerRef}>
      <div className="lp-header-bar">
        <Link href="/" aria-label="evi – zur Startseite" className="lp-header-logo">
          <Logo priority />
        </Link>

        <nav className="lp-header-nav" aria-label="Hauptnavigation">
          {DESKTOP_LINKS.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="lp-header-actions">
          <Link
            href="/#early-access"
            className="lp-pill lp-pill-soft lp-header-cta"
            onClick={() => void track(ANALYTICS_EVENTS.navbarEarlyAccessClick)}
          >
            Early Access
          </Link>
          <Link
            href="/akute-hilfe"
            className="lp-header-help"
            aria-label="Akute Hilfe"
          >
            <HelpIcon />
            <span className="lp-header-help-label" aria-hidden="true">
              Akute Hilfe
            </span>
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="lp-header-toggle"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? "Menü schließen" : "Menü öffnen"}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav id="site-menu" className="lp-menu" aria-label="Mobile Hauptnavigation">
          <p className="lp-menu-label">Auf dieser Seite</p>
          <ul>
            {NAV_LINKS.filter((link) => link.href.startsWith("/#")).map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={() => setMenuOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="lp-menu-label">Mehr</p>
          <ul>
            <li>
              <Link href="/frag-evi" onClick={() => setMenuOpen(false)}>
                Frag evi
              </Link>
            </li>
            <li>
              <Link href="/akute-hilfe" onClick={() => setMenuOpen(false)}>
                Akute Hilfe
              </Link>
            </li>
          </ul>
          <Link
            href="/#early-access"
            className="lp-pill lp-pill-soft lp-menu-cta"
            onClick={() => {
              void track(ANALYTICS_EVENTS.navbarEarlyAccessClick);
              setMenuOpen(false);
            }}
          >
            Early Access sichern
          </Link>
        </nav>
      ) : null}
    </header>
  );
}

function HelpIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="lp-icon" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20.5s-7.5-4.4-7.5-10.1A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.8c0 5.7-7.5 10.1-7.5 10.1Z" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="lp-icon lp-icon-lg" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M3 6.5h18M3 12h18M3 17.5h18" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="lp-icon lp-icon-lg" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M5 5l14 14M19 5L5 19" />
    </svg>
  );
}
