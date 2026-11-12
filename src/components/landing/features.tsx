import Image from "next/image";
import Link from "next/link";

/**
 * Three cards for what evi is meant to do. All copy is drawn from the
 * existing product description; nothing promises an effect, a feature that is
 * not planned, or an approval evi does not have.
 */
const FEATURES = [
  {
    title: "Reden",
    badge: "Kostenlos",
    image: "/assets/photos/hero-sofa.jpg",
    alt: "Eine Person liegt entspannt auf einem Sofa und schaut auf ihr Smartphone.",
    text: "Ein Gespräch über deine konkrete Situation. Du schreibst, evi fragt nach. Du entscheidest, was für dich passt.",
    points: [
      "Auf Deutsch, für Erwachsene ab 18",
      "Es muss keine Erkrankung dahinterstecken",
      "Für dich kostenlos – heute und in Zukunft",
    ],
    href: "/frag-evi",
  },
  {
    title: "Sortieren",
    badge: "Orientierung",
    image: "/assets/photos/hero-3.jpg",
    alt: "Eine Person geht allein über einen grünen Hügel unter weitem Himmel.",
    text: "Was weißt du, was vermutest du und was brauchst du? Gemeinsam wird aus Chaos wieder ein klarer Gedanke.",
    points: [
      "Erst verstehen, dann gemeinsam sortieren",
      "Ein Gedanke, ein Gespräch oder der Weg zu Hilfe",
      "Ziel: mehr Selbstständigkeit, nicht mehr App-Zeit",
    ],
    href: "/#faq",
  },
  {
    title: "Für andere da sein",
    badge: "Umfeld",
    image: "/assets/photos/hero-4.jpg",
    alt: "Eine Person legt einer nachdenklichen Frau tröstend die Hand auf die Schulter.",
    text: "Du möchtest jemanden in deinem Umfeld besser verstehen oder unterstützen? Auch dafür ist evi gedacht.",
    points: [
      "Deine Beobachtungen stehen im Mittelpunkt",
      "Deine eigene Belastung zählt mit",
      "Ohne die andere Person zu beurteilen",
    ],
    href: "/frag-evi",
  },
] as const;

export function Features() {
  return (
    <section id="funktionen" className="lp-features" aria-labelledby="funktionen-titel">
      <Ribbons />
      <h2 id="funktionen-titel" className="lp-display">
        Was evi für dich tun soll
      </h2>
      <ul className="lp-feature-grid">
        {FEATURES.map((feature) => (
          <li key={feature.title} className="lp-feature">
            <div className="lp-feature-media">
              <Image
                src={feature.image}
                alt={feature.alt}
                fill
                sizes="(min-width: 1024px) 30vw, 92vw"
              />
              <span className="lp-feature-badge">{feature.badge}</span>
            </div>
            <div className="lp-feature-body">
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
              <ul className="lp-checks">
                {feature.points.map((point) => (
                  <li key={point}>
                    <CheckIcon />
                    {point}
                  </li>
                ))}
              </ul>
              <Link
                href={feature.href}
                className="lp-pill lp-pill-soft lp-feature-cta"
                aria-label={`Mehr erfahren: ${feature.title}`}
              >
                Mehr erfahren
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Two broad pastel loops behind the cards, drawn for this page. */
function Ribbons() {
  return (
    <svg className="lp-ribbons" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d="M-120 620C120 380 380 300 560 420S780 820 1040 760 1380 360 1600 300" />
      <path d="M-80 140C220 60 420 220 520 420S900 780 1180 640 1500 420 1560 520" />
    </svg>
  );
}

export function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="lp-check" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="10" cy="10" r="7.5" />
      <path d="m6.9 10.2 2.1 2.1 4.1-4.4" />
    </svg>
  );
}
