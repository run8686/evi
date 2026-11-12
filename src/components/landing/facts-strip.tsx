import { CtaLink } from "@/components/landing/cta-link";
import { ANALYTICS_EVENTS } from "@/lib/analytics/events";

/**
 * Plain facts in the strip under the hero. Every item is a promise the site
 * already makes elsewhere (FAQ, signup copy); nothing here names a partner,
 * certification or insurer, because evi has none to name yet.
 */
const FACTS = ["Kostenlos", "Auf Deutsch", "Ab 18 Jahren", "Kein Abo"] as const;

export function FactsStrip() {
  return (
    <section className="lp-facts" aria-label="evi auf einen Blick">
      <div className="lp-facts-inner">
        <ul className="lp-facts-list">
          {FACTS.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
        <CtaLink
          href="#early-access"
          event={ANALYTICS_EVENTS.earlyAccessClick}
          location="facts_strip"
          className="lp-pill lp-pill-dark lp-facts-cta"
        >
          Early Access sichern
        </CtaLink>
      </div>
    </section>
  );
}
