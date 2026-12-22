"use client";

import { useRef, useState } from "react";

import type { GespraechsBild } from "@/components/telefon/gespraeche";
import { Telefon, type Modus } from "@/components/telefon/telefon";
import { TextLink } from "@/components/ui/bausteine";
import { Farbwellen } from "./farbwellen";
import { Icon, type IconName } from "@/components/ui/icons";

const SITUATIONEN: readonly {
  bild: GespraechsBild;
  titel: string;
  hinweis?: string;
}[] = [
  { bild: "sit1", titel: "Ich kann nach Feierabend nicht abschalten." },
  {
    bild: "sit2",
    titel: "Einer Freundin geht es schlecht. Wie kann ich helfen?",
    hinweis: "evi stellt keine Ferndiagnosen über andere.",
  },
  {
    bild: "sit3",
    titel: "Ich warte auf einen Therapieplatz. Was mache ich bis dahin?",
  },
  { bild: "sit4", titel: "Warum lässt mich dieser Streit nicht los?" },
];

const MODI: readonly {
  modus: Modus;
  label: string;
  icon: IconName;
  hinweis: string;
}[] = [
  {
    modus: "text",
    label: "Schreiben",
    icon: "stift",
    hinweis:
      "Beispielgespräch, gekürzt. Jedes Gespräch mit evi verläuft anders.",
  },
  {
    modus: "sprache",
    label: "Sprechen",
    icon: "mikrofon",
    hinweis:
      "Beispiel für ein Sprachgespräch, hier als Text gezeigt. Jedes Gespräch mit evi verläuft anders.",
  },
];

export function Situationen() {
  const [aktiv, setAktiv] = useState(0);
  const [modus, setModus] = useState<Modus>("text");
  const [gestartet, setGestartet] = useState(false);
  const reiter = useRef<(HTMLButtonElement | null)[]>([]);

  const waehle = (i: number) => {
    setAktiv(i);
    setGestartet(true);
  };
  const gehe = (schritt: number) => {
    const n = (aktiv + schritt + SITUATIONEN.length) % SITUATIONEN.length;
    waehle(n);
    reiter.current[n]?.focus();
  };

  return (
    <section
      id="situationen"
      aria-labelledby="sit-titel"
      className="sektion overflow-clip bg-sand"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 lg:grid-cols-[minmax(0,1fr)_420px] lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-16 xl:gap-x-24">
        <div className="relative z-10 lg:row-start-2">
          <span className="dachzeile">So fühlt sich evi an</span>
          <h2 id="sit-titel" className="h2 mt-3">
            Worüber möchtest du sprechen?
          </h2>
          <p className="lauftext mt-3.5 max-w-[520px] lg:mt-4">
            Wähle eine Situation und sieh, wie ein Gespräch mit evi beginnen
            kann. Schreib oder sprich – wie es dir gerade leichter fällt.
          </p>
          <div
            role="tablist"
            aria-label="Situationen"
            aria-orientation="vertical"
            className="chips -mx-5 mt-6 flex snap-x scroll-px-5 gap-2 overflow-x-auto px-5 py-1 md:-mx-10 md:scroll-px-10 md:px-10 lg:mx-0 lg:mt-9 lg:grid lg:overflow-visible lg:p-0"
          >
            {SITUATIONEN.map(({ titel }, i) => (
              <button
                key={titel}
                ref={(el) => {
                  reiter.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`sit-tab-${i}`}
                aria-selected={i === aktiv}
                aria-controls="sit-panel"
                tabIndex={i === aktiv ? 0 : -1}
                onClick={() => waehle(i)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                    e.preventDefault();
                    gehe(1);
                  } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                    e.preventDefault();
                    gehe(-1);
                  }
                }}
                className="min-h-12 max-w-[260px] flex-none snap-start rounded-2xl border-[1.5px] border-[#2A005126] px-4 py-2.5 text-left text-[15px] leading-[1.35] font-medium aria-selected:border-aubergine aria-selected:bg-white aria-selected:font-semibold lg:w-full lg:max-w-none lg:rounded-l-none lg:rounded-r-[14px] lg:border-0 lg:border-l-[3px] lg:border-transparent lg:px-6 lg:py-5 lg:text-lg lg:leading-[1.4] lg:hover:bg-white/60 lg:aria-selected:hover:bg-white"
              >
                {titel}
              </button>
            ))}
          </div>
        </div>

        <div
          id="sit-panel"
          role="tabpanel"
          aria-labelledby={`sit-tab-${aktiv}`}
          className="relative isolate mt-10 lg:col-start-2 lg:row-span-full lg:mt-0"
        >
          <Farbwellen />
          <div
            role="group"
            aria-label="Wie möchtest du mit evi reden?"
            className="mx-auto mb-5 flex w-full max-w-[312px] gap-1 rounded-full border border-linie bg-white p-1 lg:max-w-[302px]"
          >
            {MODI.map(({ modus: m, label, icon }) => (
              <button
                key={m}
                type="button"
                aria-pressed={m === modus}
                onClick={() => {
                  setModus(m);
                  setGestartet(true);
                }}
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full px-3.5 text-[15px] font-semibold text-gedaempft aria-pressed:bg-aubergine aria-pressed:text-white"
              >
                <Icon name={icon} strich={1.8} />
                {label}
              </button>
            ))}
          </div>
          <Telefon
            bild={SITUATIONEN[aktiv].bild}
            modus={modus}
            play={gestartet || undefined}
            className="[--tel:.867] lg:[--tel:.84]"
          />
          <p className="mt-3.5 text-center text-sm leading-normal text-gedaempft">
            {MODI.find((m) => m.modus === modus)?.hinweis}
          </p>
          {SITUATIONEN[aktiv].hinweis ? (
            <p className="mt-1 text-center text-sm leading-normal text-gedaempft">
              {SITUATIONEN[aktiv].hinweis}
            </p>
          ) : null}
        </div>

        <div className="relative z-10 mt-5 lg:row-start-3 lg:mt-6">
          <TextLink href="/so-funktioniert-evi">
            Mehr darüber, wie evi arbeitet
          </TextLink>
        </div>
      </div>
    </section>
  );
}
