"use client";

import { useEffect, useState, type RefObject } from "react";

const STUFEN = Array.from({ length: 21 }, (_, i) => i / 20);

/**
 * Halb sichtbar heißt: Die Hälfte des Elements ist im Bild. Ist das Element
 * höher als das Fenster, reicht es, wenn es das halbe Fenster füllt. Sonst
 * würde die Schwelle auf kleinen Handys nie erreicht.
 */
export function istHalbSichtbar(e: IntersectionObserverEntry): boolean {
  if (!e.isIntersecting) return false;
  const fenster = e.rootBounds?.height ?? window.innerHeight;
  return e.intersectionRatio >= 0.5 || e.intersectionRect.height >= fenster / 2;
}

export function beobachteHalbSichtbar(
  elemente: Iterable<Element>,
  beiSichtbar: (element: Element) => void,
): () => void {
  const beobachter = new IntersectionObserver(
    (eintraege) => {
      for (const e of eintraege) if (istHalbSichtbar(e)) beiSichtbar(e.target);
    },
    { threshold: STUFEN },
  );
  for (const el of elemente) beobachter.observe(el);
  return () => beobachter.disconnect();
}

/** Wird einmal wahr, sobald das Element halb sichtbar ist, und bleibt es. */
export function useSichtbar(ref: RefObject<Element | null>): boolean {
  const [sichtbar, setSichtbar] = useState(false);
  useEffect(() => {
    if (sichtbar || !ref.current) return;
    return beobachteHalbSichtbar([ref.current], () => setSichtbar(true));
  }, [ref, sichtbar]);
  return sichtbar;
}
