"use client";

import { useEffect, useRef, useState } from "react";

import { SymbolListe } from "@/components/ui/bausteine";
import { PlusMinus } from "@/components/ui/icons";

const ARTEN = [
  {
    id: "eap",
    name: "Mitarbeiterberatungen",
    punkte: [
      "Erreichbar, wenn Ihre Beratung es nicht ist – und für Menschen, die nie anrufen würden.",
      "Besser vorbereitete Erstgespräche: Ratsuchende kommen mit sortierten Gedanken.",
      "Begleitung zwischen den Beratungsgesprächen.",
      "evi führt zu Ihrer Beratung – nicht an ihr vorbei.",
    ],
  },
  {
    id: "kassen",
    name: "Krankenkassen und BKKs",
    punkte: [
      "Begleitung für Versicherte in Wartezeiten auf Behandlung.",
      "Orientierung zu Ihren eigenen Angeboten, im passenden Moment.",
      "Ein Baustein für die betriebliche Gesundheitsförderung Ihrer Firmenkunden.",
      "Gemeinsame Auswertung mit vorher festgelegten Messgrößen.",
    ],
  },
  {
    id: "vers",
    name: "Versicherungen",
    punkte: [
      "Ein niedrigschwelliges Präventionsangebot für Versicherte, etwa in der betrieblichen Krankenversicherung.",
      "Orientierung zu den Leistungen, die Versicherte bereits haben.",
    ],
  },
  {
    id: "plattform",
    name: "Plattformen und Gesundheitsanbieter",
    punkte: [
      "evi als Gesprächsangebot für Ihre Nutzer:innen.",
      "Gemeinsame Gestaltung von Übergängen zu Ihren Leistungen.",
      "Sie bieten Gespräche oder Beratung an? Als Teil der evi Guides erreichen Sie Menschen, die genau jetzt mit jemandem sprechen möchten.",
    ],
  },
  {
    id: "forschung",
    name: "Forschung",
    punkte: [
      "Gemeinsame Evaluation von Nutzung, Übergängen in Hilfe und Wohlbefinden.",
      "Zugang zu einem Produkt, das von Anfang an auf Auswertung ausgelegt ist.",
    ],
  },
];

const FORSCHUNG = ARTEN.length - 1;

/** Reiter ab 1024 px, darunter Akkordeons. #forschung öffnet die Forschung. */
export function Partnerarten() {
  const [aktiv, setAktiv] = useState(0);
  const reiter = useRef<(HTMLButtonElement | null)[]>([]);
  const forschung = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const oeffne = () => {
      if (window.location.hash !== "#forschung") return;
      setAktiv(FORSCHUNG);
      const details = forschung.current;
      if (!details) return;
      details.open = true;
      // Auf dem Desktop ist das Akkordeon ausgeblendet, dann passt der Anker.
      if (details.offsetParent) details.scrollIntoView();
    };
    const start = requestAnimationFrame(oeffne);
    window.addEventListener("hashchange", oeffne);
    return () => {
      cancelAnimationFrame(start);
      window.removeEventListener("hashchange", oeffne);
    };
  }, []);

  const gehe = (schritt: number) => {
    const n = (aktiv + schritt + ARTEN.length) % ARTEN.length;
    setAktiv(n);
    reiter.current[n]?.focus();
  };

  const art = ARTEN[aktiv];

  return (
    <div id="forschung" className="mt-10 lg:mt-8">
      <div className="hidden lg:block">
        <div
          role="tablist"
          aria-label="Partnerart"
          className="inline-flex flex-wrap gap-1.5 rounded-[28px] bg-sand p-1.5"
        >
          {ARTEN.map(({ id, name }, i) => (
            <button
              key={id}
              ref={(el) => {
                reiter.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`ptab-${id}`}
              aria-selected={i === aktiv}
              aria-controls="ppanel"
              tabIndex={i === aktiv ? 0 : -1}
              onClick={() => setAktiv(i)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") {
                  e.preventDefault();
                  gehe(1);
                } else if (e.key === "ArrowLeft") {
                  e.preventDefault();
                  gehe(-1);
                }
              }}
              className="min-h-11 rounded-full px-[18px] text-[15px] font-semibold text-gedaempft aria-selected:bg-white aria-selected:text-aubergine aria-selected:shadow-[0_1px_2px_#2A00511f]"
            >
              {name}
            </button>
          ))}
        </div>
        <div
          key={art.id}
          role="tabpanel"
          id="ppanel"
          aria-labelledby={`ptab-${art.id}`}
          className="karte mt-8 animate-[v4fade_.2s_ease_both] p-10"
        >
          <h3 className="h3">{art.name}</h3>
          <SymbolListe punkte={art.punkte} className="mt-6 gap-4 text-lg!" />
        </div>
      </div>

      <div className="border-b border-linie-stark lg:hidden">
        {ARTEN.map(({ id, name, punkte }, i) => (
          <details
            key={id}
            ref={i === FORSCHUNG ? forschung : undefined}
            open={i === 0}
            className="akkordeon scroll-mt-24 border-t border-linie-stark"
          >
            <summary className="min-h-16 gap-5 py-[18px] text-aubergine">
              <h3 className="text-[17px] leading-[1.35] font-semibold text-tinte">
                {name}
              </h3>
              <PlusMinus />
            </summary>
            <SymbolListe punkte={punkte} className="gap-3.5 pb-7" />
          </details>
        ))}
      </div>
    </div>
  );
}
