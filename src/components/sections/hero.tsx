import Image from "next/image";
import { TrackedCta } from "@/components/ui/tracked-cta";
import { ANALYTICS_EVENTS } from "@/lib/analytics/events";

export function Hero() {
  return (
    <section className="evi-hero evi-hero-immersive" aria-labelledby="hero-title">
      <div className="evi-hero-copy">
        <p className="evi-eyebrow">Dein digitaler Begleiter mit KI</p>
        <h1 id="hero-title">evi möchte nicht, dass du auf ewig bleibst.</h1>
        <p className="evi-hero-description">
          Wir wollen dich begleiten, bis aus Chaos wieder Klarheit und aus
          Unsicherheit wieder Richtung wird. Irgendwann soll evi in den
          Hintergrund rücken – weil du deinen Weg wieder selbst siehst.
        </p>
        <div className="evi-hero-actions">
          <TrackedCta
            href="#early-access"
            event={ANALYTICS_EVENTS.heroEarlyAccessClick}
            size="lg"
          >
            Early Access sichern
          </TrackedCta>
          <a href="#so-funktioniert" className="evi-text-link">
            evi kennenlernen
          </a>
        </div>
        <p className="evi-free-note">
          Für dich kostenlos. Heute und auch in Zukunft.
        </p>
        <p className="evi-hero-status">
          In Entwicklung · Jetzt vormerken, später in kleinen Testwellen
          starten.
        </p>
      </div>
      <div className="evi-hero-photo">
        <Image
          src="/assets/photos/hero-sofa.jpg"
          alt="Eine Person entspannt auf einem Sofa und schaut auf ihr Smartphone."
          fill
          preload
          sizes="100vw"
        />

      </div>
    </section>
  );
}
