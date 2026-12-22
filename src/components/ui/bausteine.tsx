import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { Icon, PlusMinus, type IconName } from "./icons";
import { Wellen, type Wellenfarbe } from "./wellen";

const FLAECHEN = {
  creme: "bg-creme",
  weiss: "bg-white",
  sand: "bg-sand",
  lavendel: "bg-lavendel",
  verlauf:
    "bg-[linear-gradient(135deg,#e6e1fc_0%,#f3e2f6_50%,#fde4e9_100%)]",
  aubergine: "dunkel bg-aubergine text-white",
} as const;

/** Abschnitt mit Seitenrand und Sektionsabstand; `breite` begrenzt den Inhalt. */
export function Abschnitt({
  id,
  titelId,
  flaeche = "creme",
  bild,
  breite = "max-w-[1200px]",
  wellen,
  className = "",
  children,
}: {
  id?: string;
  titelId?: string;
  flaeche?: keyof typeof FLAECHEN;
  /** Farbbild hinter dem Inhalt, läuft unten in Aubergine aus. */
  bild?: string;
  breite?: string;
  /** Wellen am oberen und unteren Rand, jeweils in der Farbe des Nachbarn. */
  wellen?: { oben?: Wellenfarbe; unten?: Wellenfarbe };
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={titelId}
      className={`sektion ${bild || wellen ? "isolate overflow-hidden" : ""} ${FLAECHEN[flaeche]} ${className}`}
    >
      {bild ? (
        <>
          <Image
            src={bild}
            alt=""
            fill
            unoptimized
            className="-z-20 object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#2a005152_0%,#2a005180_60%,#2a0051_100%)]"
          />
        </>
      ) : null}
      {wellen?.oben ? <Wellen farbe={wellen.oben} oben /> : null}
      {wellen?.unten ? <Wellen farbe={wellen.unten} /> : null}
      <div className={`mx-auto ${breite}`}>{children}</div>
    </section>
  );
}

type LinkProps = {
  href: string;
  children: ReactNode;
  pfeil?: boolean;
  className?: string;
};

function istExtern(href: string) {
  return /^(mailto:|tel:|https?:)/.test(href);
}

/** next/link für interne Ziele, ein einfaches <a> für Mail, Telefon und Extern. */
function Ziel({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  return istExtern(href) || href.startsWith("#") ? (
    <a href={href} className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export function KnopfLink({
  href,
  art,
  children,
  className = "",
}: LinkProps & { art: "p" | "w" | "o" }) {
  return (
    <Ziel href={href} className={`btn btn-${art} ${className}`}>
      {children}
      <Icon name="pfeil" />
    </Ziel>
  );
}

export function TextLink({
  href,
  children,
  pfeil = true,
  className = "",
}: LinkProps) {
  return (
    <Ziel href={href} className={`textlink ${className}`}>
      {children}
      {pfeil ? <Icon name="pfeil" /> : null}
    </Ziel>
  );
}

const BILDER = {
  warm: "/bilder/hintergrund-warm.webp",
  dunkel: "/bilder/hintergrund-dunkel.jpg",
} as const;

/** Seitenkopf mit Hintergrundbild, weißer Schrift und Wellen am unteren Rand. */
export function BildKopf({
  bild,
  danach = "creme",
  className = "py-14 pb-16 lg:py-28",
  children,
}: {
  bild: keyof typeof BILDER;
  /** Fläche des folgenden Abschnitts, in die die Wellen auslaufen. */
  danach?: Wellenfarbe;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby="seite-titel"
      className={`dunkel schein relative isolate overflow-hidden bg-aubergine px-5 text-white md:px-10 lg:px-[60px] ${className}`}
    >
      <picture>
        {/* Auf dem Handy ist der Kopf hochkant: Die gedrehte Fassung zeigt
            viel mehr vom Bild und wird weniger vergrößert. */}
        {bild === "warm" ? (
          <source
            media="(width < 48rem)"
            srcSet="/bilder/hintergrund-warm-hoch.jpg"
          />
        ) : null}
        <Image
          src={BILDER[bild]}
          alt=""
          fill
          loading="eager"
          fetchPriority="high"
          // Als Datei ausliefern: Erneutes Komprimieren würde die Körnung verfälschen.
          unoptimized
          className="-z-20 object-cover"
        />
      </picture>
      <Wellen farbe={danach} />
      <div className="mx-auto max-w-[1200px]">{children}</div>
    </section>
  );
}

export type Frage = { frage: string; antwort: ReactNode; id?: string; offen?: boolean };

export function Fragen({ fragen }: { fragen: readonly Frage[] }) {
  return (
    <div className="mx-auto mt-10 max-w-[800px] border-b border-linie-stark">
      {fragen.map(({ frage, antwort, id, offen }) => (
        <details
          key={frage}
          id={id}
          open={offen}
          className="akkordeon border-t border-linie-stark"
        >
          <summary className="min-h-16 gap-5 py-[18px] text-aubergine lg:py-5">
            <span className="text-[17px] leading-[1.35] font-semibold text-tinte lg:text-[19px]">
              {frage}
            </span>
            <PlusMinus />
          </summary>
          <div className="pb-7 text-base leading-[1.55] text-gedaempft lg:pr-14 lg:text-[17px]">
            {antwort}
          </div>
        </details>
      ))}
    </div>
  );
}

export function FragenAbschnitt({
  fragen,
  flaeche = "creme",
}: {
  fragen: readonly Frage[];
  flaeche?: "creme" | "sand";
}) {
  return (
    <Abschnitt id="faq" titelId="faq-titel" flaeche={flaeche} breite="max-w-[800px]">
      <h2 id="faq-titel" className="h2 lg:text-center">
        Häufige Fragen
      </h2>
      <Fragen fragen={fragen} />
    </Abschnitt>
  );
}

/** Liste mit Symbol vor jedem Punkt. */
export function SymbolListe({
  punkte,
  icon = "haken",
  className = "gap-3.5",
}: {
  punkte: readonly string[];
  icon?: IconName;
  className?: string;
}) {
  return (
    <ul className={`grid text-[17px] leading-[1.55] ${className}`}>
      {punkte.map((punkt) => (
        <li key={punkt} className="flex items-start gap-3">
          <Icon
            name={icon}
            size={22}
            strich={1.5}
            className="mt-0.5 text-aubergine"
          />
          <span>{punkt}</span>
        </li>
      ))}
    </ul>
  );
}

/** Vier nummerierte Schritte: nebeneinander ab 1024 px, darunter als Zeitachse. */
export function Schritte({
  schritte,
}: {
  schritte: readonly { titel: string; text: string }[];
}) {
  return (
    <ol className="relative mt-10 grid lg:mt-14 lg:grid-cols-4 lg:gap-8 lg:before:absolute lg:before:inset-x-[22px] lg:before:top-[22px] lg:before:h-[1.5px] lg:before:bg-[#2A005126] lg:before:content-['']">
      {schritte.map(({ titel, text }, i) => (
        <li
          key={titel}
          className="relative flex gap-[18px] pb-7 before:absolute before:top-10 before:bottom-0 before:left-[19.25px] before:w-[1.5px] before:bg-[#2A005126] before:content-[''] last:pb-0 last:before:hidden lg:block lg:pb-0 lg:before:hidden"
        >
          <span
            aria-hidden="true"
            className="relative z-10 inline-flex size-10 flex-none items-center justify-center rounded-full bg-aubergine text-[15px] font-bold text-white lg:size-11 lg:text-base"
          >
            {i + 1}
          </span>
          <div>
            <h3 className="h3 mt-1.5 lg:mt-5">{titel}</h3>
            <p className="mt-1.5 text-base leading-[1.55] text-gedaempft lg:mt-2 lg:text-[17px]">
              {text}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Drei Spalten mit großem Symbol. */
export function Merkmale({
  punkte,
}: {
  punkte: readonly { icon: IconName; titel: string; text: string }[];
}) {
  return (
    <div className="mt-10 grid items-start gap-10 lg:mt-12 lg:grid-cols-3 lg:gap-12">
      {punkte.map(({ icon, titel, text }) => (
        <div key={titel}>
          <Icon name={icon} size={40} strich={1.5} className="text-aubergine" />
          <h3 className="h3 mt-5">{titel}</h3>
          <p className="lauftext mt-2.5">{text}</p>
        </div>
      ))}
    </div>
  );
}
