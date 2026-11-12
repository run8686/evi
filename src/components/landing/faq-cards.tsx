import Link from "next/link";

import { CtaLink } from "@/components/landing/cta-link";
import { ANALYTICS_EVENTS } from "@/lib/analytics/events";
import { FAQ_GROUPS } from "@/lib/content/faq";

const TONES = ["plum", "lilac", "sky", "lilac", "sky", "plum"] as const;

/**
 * The FAQ as a wall of colour cards. This slot holds customer reviews on
 * pages like this one; evi has no real, consented voices yet, so it answers
 * the questions people actually ask instead of inventing quotes.
 */
export function FaqCards() {
  const items = FAQ_GROUPS.flatMap((group) => group.items);
  return (
    <section id="faq" className="lp-faq" aria-labelledby="faq-titel">
      <h2 id="faq-titel" className="lp-display">
        Bevor du dich entscheidest
      </h2>
      <ul className="lp-faq-grid">
        {items.map((item, index) => (
          <li key={item.question} className={`lp-faq-card lp-tone-${TONES[index % TONES.length]}`}>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
            {item.question === "Was passiert mit meinen Daten?" ? (
              <Link href="/datenschutz">Datenschutzerklärung lesen</Link>
            ) : null}
          </li>
        ))}
      </ul>
      <div className="lp-faq-cta">
        <CtaLink
          href="#early-access"
          event={ANALYTICS_EVENTS.earlyAccessClick}
          location="faq"
          className="lp-pill lp-pill-soft"
        >
          Early Access sichern
        </CtaLink>
      </div>
    </section>
  );
}
