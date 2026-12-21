"use client";

import { useEffect, useRef, useState } from "react";

import type { TelefonBild } from "@/components/telefon/gespraeche";
import { Telefon } from "@/components/telefon/telefon";
import { beobachteHalbSichtbar } from "@/lib/hooks/use-sichtbar";

const KAPITEL: readonly {
  bild: TelefonBild;
  name: string;
  titel: string;
  text: string;
  hinweis: string;
}[] = [
  {
    bild: "sprechen",
    name: "Sprechen",
    titel: "Sag es laut – oder schreib es auf.",
    text: "Tag und Nacht, ohne Termin: Sprich mit evi wie am Telefon oder tipp, was dir durch den Kopf geht. evi hört zu, ohne zu urteilen. Du bist für dich – aber nicht allein.",
    hinweis: "Beispielansicht",
  },
  {
    bild: "sortieren",
    name: "Sortieren",
    titel: "evi sagt nicht einfach: „Du hast recht.“",
    text: "evi stellt Fragen, die Antworten kommen von dir. Statt dir zuzustimmen oder fertige Lösungen zu liefern, hilft dir evi, deine Gedanken zu ordnen – und zeigt dir auch eine andere Sicht, wenn sie weiterhilft.",
    hinweis: "Beispielgespräch",
  },
  {
    bild: "merken",
    name: "Erinnern",
    titel: "Du musst nicht jedes Mal von vorn anfangen.",
    text: "Wenn du möchtest, merkt sich evi, worüber ihr gesprochen habt. So kann evi an frühere Gespräche anknüpfen – und du siehst jederzeit, was gespeichert ist. Im Inkognito-Modus merkt sich evi nichts.",
    hinweis: "Beispielansicht",
  },
  {
    bild: "hilfe",
    name: "Hilfe finden",
    titel: "Wenn du mehr brauchst, zeigt evi dir den Weg.",
    text: "Beratung über deinen Arbeitgeber, Betriebsarzt, Hausarztpraxis, psychotherapeutische Sprechstunde: evi hilft dir herauszufinden, was passt, erklärt dir, wie der erste Schritt geht, und hilft dir, das Gespräch vorzubereiten. Bieten dein Arbeitgeber, deine Hochschule oder deine Krankenkasse eigene Programme an, zeigt dir evi, wofür sie da sind, und schlägt dir vor, was zu dir passt. Wenn du lieber mit einem Menschen sprichst, vermittelt dir evi ein Gespräch mit den evi Guides. Beim nächsten Gespräch fragt evi nach, wie es war – und sucht mit dir einen anderen Weg, wenn es nicht gepasst hat.",
    hinweis: "Beispielansicht",
  },
  {
    bild: "privat",
    name: "Privatsphäre und Grenzen",
    titel:
      "Was du erzählst, bleibt bei dir. Und wenn es ernst wird, ist evi ehrlich.",
    text: "Du entscheidest, was evi sich merkt, und löschst, was nicht bleiben soll – oder du sprichst im Inkognito-Modus ganz ohne Erinnerung. Deine Gespräche sind verschlüsselt und in der EU gehostet. evi ist kein Krisendienst: Wenn es akut wird, sagt evi das klar und zeigt dir sofort Menschen, die jetzt helfen.",
    hinweis: "Beispielansicht",
  },
];

const nummer = (i: number) => String(i + 1).padStart(2, "0");

/** Fünf Kapitel: ab 1024 px mit einem mitlaufenden Telefon, darunter je eins. */
export function Kapitel() {
  const [aktiv, setAktiv] = useState(0);
  const artikel = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const elemente = artikel.current.filter((el) => el !== null);
    return beobachteHalbSichtbar(elemente, (el) =>
      setAktiv(elemente.indexOf(el as HTMLElement)),
    );
  }, []);

  const springe = (i: number) => {
    setAktiv(i);
    const ruhig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    artikel.current[i]?.scrollIntoView({
      behavior: ruhig ? "auto" : "smooth",
      block: "center",
    });
  };

  return (
    <section
      aria-label="So arbeitet evi"
      className="bg-creme lg:px-[60px] lg:pt-10 lg:pb-20"
    >
      <div className="mx-auto max-w-[1240px] lg:grid lg:grid-cols-[minmax(0,1fr)_320px_150px] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_320px_200px] xl:gap-[72px]">
        <div>
          {KAPITEL.map(({ bild, name, titel, text, hinweis }, i) => (
            <article
              key={bild}
              id={`kapitel-${nummer(i)}`}
              ref={(el) => {
                artikel.current[i] = el;
              }}
              className={`px-5 py-16 md:px-10 lg:flex lg:min-h-[680px] lg:flex-col lg:justify-center lg:bg-transparent lg:p-0 lg:transition-opacity lg:duration-[250ms] ${i % 2 ? "bg-sand" : ""} ${i === aktiv ? "" : "lg:opacity-80"}`}
            >
              <span className="dachzeile">
                {nummer(i)} · {name}
              </span>
              <h2 className="h2 mt-3">{titel}</h2>
              <p className="lauftext mt-4 lg:mt-[18px]">{text}</p>
              <div className="mt-8 lg:hidden">
                <Telefon bild={bild} className="[--tel:.72]" />
                <p className="mt-3.5 text-center text-sm leading-normal text-gedaempft">
                  {hinweis}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="relative hidden lg:block">
          <div className="sticky top-[88px] pt-6">
            <div
              key={KAPITEL[aktiv].bild}
              className="animate-[v4fade_.25s_ease_both]"
            >
              <Telefon bild={KAPITEL[aktiv].bild} className="[--tel:.84]" />
            </div>
            <p className="mt-3.5 text-center text-sm leading-normal text-gedaempft">
              Beispielansicht
            </p>
          </div>
        </div>

        <nav aria-label="Kapitel" className="relative hidden lg:block">
          <div className="sticky top-40 pt-20">
            <ol className="border-l-[1.5px] border-[#2A005126] pl-4">
              {KAPITEL.map(({ bild, name }, i) => (
                <li key={bild}>
                  <button
                    type="button"
                    onClick={() => springe(i)}
                    aria-current={i === aktiv ? "step" : undefined}
                    className="flex min-h-11 w-full gap-2.5 py-2 text-left text-[15px] font-medium text-gedaempft aria-[current=step]:font-bold aria-[current=step]:text-aubergine"
                  >
                    <span className="w-6 flex-none">{nummer(i)}</span>
                    <span>{name}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </nav>
      </div>
    </section>
  );
}
