import Image from "next/image";

import { Mascot } from "@/components/brand/logo";
import { ViewTracker } from "@/components/ui/view-tracker";
import { WaitlistForm } from "@/components/waitlist/waitlist-form";
import { ANALYTICS_EVENTS } from "@/lib/analytics/events";

/**
 * The three real steps of the Early Access flow, next to the signup form.
 * Each step describes what actually happens (double opt-in, invitation in
 * waves, no fixed date) — no instant access, no queue position.
 */
const STEPS = [
  {
    title: "Vormerken",
    text: "Trag deine E-Mail-Adresse ein und wähle, wie du von evi erfahren hast. Auch Keine Angabe ist möglich. Der Vorname ist freiwillig.",
  },
  {
    title: "Adresse bestätigen",
    text: "Du bekommst eine E-Mail mit einem Bestätigungslink. Abmelden geht jederzeit über den Link in unseren E-Mails.",
  },
  {
    title: "Einladung erhalten",
    text: "Wir laden schrittweise in kleine Testwellen ein. Einen festen Starttermin sagen wir nicht zu.",
  },
] as const;

export function HowItWorks() {
  return (
    <section id="so-funktioniert" className="lp-how" aria-labelledby="so-titel">
      <div className="lp-how-steps">
        <div className="lp-how-heading">
          <h2 id="so-titel" className="lp-display">
            So merkst du dich vor
          </h2>
          <Loop />
        </div>
        <ol className="lp-steps-card">
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <span className="lp-step-tag">Schritt {index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
        <Mascot className="lp-how-mascot" />
      </div>

      <div id="early-access" className="lp-how-signup">
        <ViewTracker event={ANALYTICS_EVENTS.earlyAccessSectionView} />
        <Image
          src="/assets/photos/hero-2.jpg"
          alt=""
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="lp-how-photo"
        />
        <div className="lp-glass">
          <h2 className="lp-glass-title">
            Sei von Anfang an dabei. Wir sagen dir Bescheid, sobald du evi
            testen kannst.
          </h2>
          <div className="lp-glass-form">
            <WaitlistForm />
          </div>
        </div>
      </div>
    </section>
  );
}

/** A hand-drawn loop under the heading. */
function Loop() {
  return (
    <svg className="lp-loop" viewBox="0 0 160 100" aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="lp-loop-gradient" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#f68fd6" />
          <stop offset="0.55" stopColor="#c5c0f2" />
          <stop offset="1" stopColor="#f68fd6" />
        </linearGradient>
      </defs>
      <path
        d="M6 34c4 30 34 52 66 44 26-7 30-40 8-48-24-9-38 22-22 44 14 19 52 22 96 22"
        stroke="url(#lp-loop-gradient)"
        strokeWidth="9"
        strokeLinecap="round"
      />
    </svg>
  );
}
