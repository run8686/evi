"use client";

import { useRef, useState, type PointerEvent } from "react";

import { CtaLink } from "@/components/landing/cta-link";
import { ANALYTICS_EVENTS } from "@/lib/analytics/events";

/**
 * Everyday situations, not diagnoses: evi does not treat conditions, so the
 * carousel names what people bring to it, in the words the rest of the site
 * already uses (stress, conflicts, decisions, own reactions, worry about
 * someone else).
 */
const TOPICS = [
  {
    title: "Stress",
    text: "Wenn alles gleichzeitig zu viel wird. evi hilft dir zu sortieren, was gerade wirklich drängt.",
    orb: "a",
  },
  {
    title: "Konflikte",
    text: "Ein Streit, der nachhallt. Gemeinsam schaut ihr, was passiert ist und was dir daran wichtig ist.",
    orb: "b",
  },
  {
    title: "Entscheidungen",
    text: "Hin- und hergerissen? evi fragt nach, damit du klarer siehst, was für dich passt.",
    orb: "c",
  },
  {
    title: "Eigene Reaktionen",
    text: "Warum hat mich das so getroffen? Verstehen, was in dir vorgeht – ohne Urteil.",
    orb: "d",
  },
  {
    title: "Sorge um jemanden",
    text: "Du machst dir Sorgen um einen Menschen? Sortiere deine Beobachtungen und mögliche nächste Schritte.",
    orb: "e",
  },
] as const;

const COUNT = TOPICS.length;

/** Signed distance from the active card, wrapped into -2..2. */
function offsetOf(index: number, active: number) {
  let offset = (index - active) % COUNT;
  if (offset > COUNT / 2) offset -= COUNT;
  if (offset < -COUNT / 2) offset += COUNT;
  return offset;
}

export function TopicsCarousel() {
  const [active, setActive] = useState(2);
  // The card that wraps from one edge to the other must jump, not glide
  // across the whole row behind the others.
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const pointerStart = useRef<number | null>(null);

  const go = (step: 1 | -1) => {
    setDirection(step === 1 ? "next" : "prev");
    setActive((current) => (current + step + COUNT) % COUNT);
  };

  const onPointerDown = (event: PointerEvent) => {
    pointerStart.current = event.clientX;
  };
  const onPointerUp = (event: PointerEvent) => {
    if (pointerStart.current === null) return;
    const delta = event.clientX - pointerStart.current;
    pointerStart.current = null;
    if (Math.abs(delta) > 40) go(delta < 0 ? 1 : -1);
  };

  return (
    <section id="themen" className="lp-topics" aria-labelledby="themen-titel">
      <div className="lp-topics-head">
        <h2 id="themen-titel" className="lp-display">
          Wobei evi begleitet
        </h2>
        <p>
          Es muss keine Erkrankung dahinterstecken. evi ist für Erwachsene ab
          18, die auf Deutsch über Stress, Konflikte, Entscheidungen oder ihre
          eigenen Reaktionen nachdenken möchten – auch wenn du dir um jemanden
          Sorgen machst.
        </p>
        <div className="lp-topics-actions">
          <a href="#so-funktioniert" className="lp-pill lp-pill-soft">
            So funktioniert evi
          </a>
          <CtaLink
            href="#early-access"
            event={ANALYTICS_EVENTS.earlyAccessClick}
            location="topics"
            className="lp-pill lp-pill-outline"
          >
            Early Access sichern
          </CtaLink>
        </div>
      </div>

      <div
        className="lp-carousel"
        role="group"
        aria-roledescription="Karussell"
        aria-label="Themen, bei denen evi begleitet"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (pointerStart.current = null)}
      >
        <ul className="lp-carousel-track">
          {TOPICS.map((topic, index) => {
            const offset = offsetOf(index, active);
            const wrapping = offset === (direction === "next" ? 2 : -2);
            return (
              <li
                key={topic.title}
                className="lp-topic"
                data-offset={offset}
                data-wrapping={wrapping || undefined}
                style={{ "--offset": offset } as React.CSSProperties}
                aria-current={offset === 0 ? "true" : undefined}
              >
                <h3>{topic.title}</h3>
                <span className={`lp-orb lp-orb-${topic.orb}`} aria-hidden="true" />
                <p className="lp-topic-label">Zum Beispiel</p>
                <p className="lp-topic-text">{topic.text}</p>
              </li>
            );
          })}
        </ul>
        <div className="lp-carousel-nav">
          <button type="button" onClick={() => go(-1)} aria-label="Vorheriges Thema">
            <Chevron direction="left" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Nächstes Thema">
            <Chevron direction="right" />
          </button>
        </div>
        <p className="sr-only" aria-live="polite">
          Thema {active + 1} von {COUNT}: {TOPICS[active].title}
        </p>
      </div>
    </section>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="lp-icon lp-icon-lg" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={direction === "left" ? "M15 4.5 7.5 12l7.5 7.5" : "M9 4.5l7.5 7.5L9 19.5"} />
    </svg>
  );
}
