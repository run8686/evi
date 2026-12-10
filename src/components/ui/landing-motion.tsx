"use client";

import { useEffect } from "react";

/** Progressive enhancement: server content is visible even without JS. */
export function LandingMotion() {
  useEffect(() => {
    const root = document.querySelector(".evi-landing");
    if (!root || !window.IntersectionObserver || !Element.prototype.animate)
      return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Map<Animation, Element>();
    const cancelAnimations = () => {
      for (const animation of animations.keys()) animation.cancel();
      animations.clear();
    };
    const onPreference = () => {
      if (preference.matches) cancelAnimations();
    };
    const onFocus = (event: FocusEvent) => {
      if (!(event.target instanceof Node)) return;
      for (const [animation, element] of animations) {
        if (element.contains(event.target)) {
          animation.cancel();
          animations.delete(animation);
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          if (
            preference.matches ||
            entry.target.contains(document.activeElement)
          )
            continue;

          const photo = entry.target.matches(".evi-hero-photo");
          const targets = photo
            ? entry.target.querySelectorAll("img")
            : entry.target.matches(".evi-motion-group")
              ? entry.target.children
              : [entry.target];

          Array.from(targets).forEach((target, index) => {
            const animation = target.animate(
              photo
                ? [{ transform: "scale(1.035)" }, { transform: "scale(1)" }]
                : [
                    { opacity: 0.15, transform: "translateY(18px)" },
                    { opacity: 1, transform: "none" },
                  ],
              {
                id: "evi-entrance",
                duration: photo ? 950 : 650,
                delay: photo ? 0 : Math.min(index * 65, 260),
                easing: "cubic-bezier(.2,.7,.2,1)",
                fill: "backwards",
              },
            );
            animations.set(animation, target);
            animation.onfinish = () => animations.delete(animation);
          });
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
    );

    const groups = root.querySelectorAll(
      ".evi-hero-copy, .evi-pyramid, .evi-conversation-card, .evi-facts, .evi-audience-grid",
    );
    groups.forEach((group) => group.classList.add("evi-motion-group"));
    root
      .querySelectorAll(
        ".evi-motion-group, .evi-hero-photo, .evi-section-heading, .evi-approach-copy, .evi-product-preview, .evi-problem-grid, .evi-mission-top, .evi-research-intro, .evi-research-details, .evi-signup-layout > div",
      )
      .forEach((element) => observer.observe(element));

    preference.addEventListener("change", onPreference);
    root.addEventListener("focusin", onFocus as EventListener);
    return () => {
      observer.disconnect();
      cancelAnimations();
      groups.forEach((group) => group.classList.remove("evi-motion-group"));
      preference.removeEventListener("change", onPreference);
      root.removeEventListener("focusin", onFocus as EventListener);
    };
  }, []);

  return null;
}
