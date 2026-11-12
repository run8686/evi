import Image from "next/image";
import Link from "next/link";

import { SocialLinks } from "@/components/layout/social-links";
import { CtaLink } from "@/components/landing/cta-link";
import { ANALYTICS_EVENTS } from "@/lib/analytics/events";
import { COMPANY, SUPPORT_EMAIL } from "@/lib/constants";

const COLUMNS = [
  {
    title: "evi",
    links: [
      { href: "/#themen", label: "Wobei evi begleitet" },
      { href: "/#funktionen", label: "Was evi tun soll" },
      { href: "/#so-funktioniert", label: "So funktioniert evi" },
      { href: "/#faq", label: "FAQ" },
    ],
  },
  {
    title: "Mitmachen",
    links: [
      { href: "/#early-access", label: "Early Access" },
      { href: "/frag-evi", label: "Frag evi" },
      {
        href: `mailto:${SUPPORT_EMAIL}?subject=Austausch%20zu%20evi`,
        label: "Forschung & Partner",
      },
    ],
  },
  {
    title: "Kontakt",
    links: [{ href: `mailto:${SUPPORT_EMAIL}`, label: SUPPORT_EMAIL }],
  },
  {
    title: "Hilfe",
    links: [
      { href: "/akute-hilfe", label: "Akute Hilfe" },
      { href: "/impressum", label: "Impressum" },
      { href: "/datenschutz", label: "Datenschutz" },
    ],
  },
] as const;

/**
 * Deep plum footer: claim and CTA on the left, four link columns on the right,
 * an oversized wordmark bleeding off the bottom and a black legal bar.
 *
 * The disclaimer stays in full contrast under the claim: it is the most
 * consequential sentence on the page, not fine print.
 */
export function SiteFooter() {
  return (
    <footer className="lp-footer">
      <div className="lp-footer-main">
        <div className="lp-footer-claim">
          <p className="lp-footer-headline">
            Mehr Klarheit für deinen nächsten Schritt
          </p>
          <CtaLink
            href="/#early-access"
            event={ANALYTICS_EVENTS.earlyAccessClick}
            location="footer"
            className="lp-pill lp-pill-soft"
          >
            Early Access sichern
          </CtaLink>
          <p className="lp-footer-disclaimer">
            evi ersetzt keine Therapie, Diagnose oder ärztliche Behandlung und
            ist kein Krisendienst. Für Erwachsene ab 18 Jahren.
          </p>
        </div>

        <div className="lp-footer-columns">
          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2>{column.title}</h2>
              <ul>
                {column.links.map((link) => (
                  <li key={link.href}>
                    {link.href.startsWith("/") && !link.href.startsWith("/#") ? (
                      <Link href={link.href}>{link.label}</Link>
                    ) : (
                      <a href={link.href}>{link.label}</a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="lp-footer-wordmark" aria-hidden="true">
        <Image
          src="/assets/wordmark-white.png"
          width={1001}
          height={437}
          alt=""
          sizes="(min-width: 1024px) 76vw, 92vw"
        />
      </div>

      <div className="lp-footer-bar">
        <p>
          © {new Date().getFullYear()} {COMPANY.legalName} · {COMPANY.street} ·{" "}
          {COMPANY.city}
        </p>
        <div className="lp-footer-legal">
          <Link href="/impressum">Impressum</Link>
          <Link href="/datenschutz">Datenschutz</Link>
        </div>
        <SocialLinks background="dark" className="lp-footer-social" />
      </div>
    </footer>
  );
}
