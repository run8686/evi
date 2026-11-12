import type { ReactNode } from "react";

import { CheckIcon } from "@/components/landing/features";

/** Four promises the signup copy already makes, plus the boundary. */
const ITEMS: { title: string; text: string; icon: ReactNode }[] = [
  {
    title: "Kostenlos",
    text: "Heute und auch in Zukunft",
    icon: <path d="M17.5 6.6A6.6 6.6 0 0 0 7 12a6.6 6.6 0 0 0 10.5 5.4M4.5 10.5h8M4.5 13.5h8" />,
  },
  {
    title: "Kein Abo",
    text: "Eine E-Mail-Adresse genügt",
    icon: (
      <>
        <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
        <path d="m4.5 7 7.5 6 7.5-6" />
      </>
    ),
  },
  {
    title: "Jederzeit abmelden",
    text: "Link in jeder E-Mail",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="m8.5 12 2.4 2.4 4.6-4.8" />
      </>
    ),
  },
  {
    title: "Ehrliche Grenzen",
    text: "Kein Ersatz für Therapie",
    icon: (
      <>
        <rect x="5.5" y="10.5" width="13" height="10" rx="2.5" />
        <path d="M8.5 10.5V7.8a3.5 3.5 0 0 1 7 0v2.7" />
      </>
    ),
  },
];

export function ReadyStrip() {
  return (
    <section className="lp-ready" aria-labelledby="ready-titel">
      <div className="lp-ready-inner">
        <h2 id="ready-titel" className="lp-ready-title">
          Bereit für den
          <br />
          ersten Schritt?
        </h2>
        <ul className="lp-ready-list">
          {ITEMS.map((item) => (
            <li key={item.title}>
              <span className="lp-ready-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  {item.icon}
                </svg>
              </span>
              <span className="lp-ready-check" aria-hidden="true">
                <CheckIcon />
              </span>
              <span className="lp-ready-copy">
                <strong>{item.title}</strong>
                <span>{item.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
