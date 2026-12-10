import { CtaLink } from "@/components/landing/cta-link";
import { ANALYTICS_EVENTS } from "@/lib/analytics/events";

/**
 * Full-bleed gradient hero. The colour field is pure CSS (three drifting
 * blurred fields in evi's mascot colours), so there is no image to load and
 * the drift stops under prefers-reduced-motion.
 */
export function Hero() {
  return (
    <section className="lp-hero" aria-labelledby="hero-title">
      <div className="lp-hero-field" aria-hidden="true">
        <span className="lp-hero-blob lp-hero-blob-a" />
        <span className="lp-hero-blob lp-hero-blob-b" />
        <span className="lp-hero-blob lp-hero-blob-c" />
      </div>
      <div className="lp-hero-copy">
        <p className="lp-hero-eyebrow">Dein digitaler Begleiter mit KI</p>
        <h1 id="hero-title">
          evi möchte nicht, dass du auf ewig bleibst.
        </h1>
        <p className="lp-hero-note">In Entwicklung · Für eine spätere Testeinladung vormerken</p>
        <CtaLink
          href="#early-access"
          event={ANALYTICS_EVENTS.heroEarlyAccessClick}
          className="lp-pill lp-pill-soft"
        >
          Vormerken
        </CtaLink>
        <p className="lp-hero-note">
          Für dich kostenlos. Bezahlen sollen künftig Arbeitgeber.
        </p>
      </div>
    </section>
  );
}
