import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { Telefon } from "@/components/telefon/telefon";
import { Icon } from "@/components/ui/icons";

const FARBEN = {
  lavendel: "bg-lavendel",
  sand: "bg-sand",
  grenzen: "bg-grenzen",
  rose: "bg-rose",
  aubergine: "dunkel bg-aubergine text-white",
  violett: "dunkel bg-aubergine-hell text-white",
} as const;

function Kachel({
  farbe,
  titel,
  text,
  href,
  linkText,
  nummer,
  kopf,
  punkte,
  className,
  children,
}: {
  farbe: keyof typeof FARBEN;
  titel: string;
  text: string;
  href: string;
  linkText: string;
  nummer?: number;
  kopf?: string;
  punkte?: readonly string[];
  className: string;
  children: ReactNode;
}) {
  const dunkel = farbe === "aubergine" || farbe === "violett";
  return (
    <li
      className={`relative flex flex-col overflow-hidden rounded-karte px-[22px] pt-7 lg:px-9 lg:pt-9 ${FARBEN[farbe]} ${className}`}
    >
      {nummer ? (
        <span
          className={`dachzeile mb-3.5 flex items-center gap-2.5 ${dunkel ? "text-white/80" : ""}`}
        >
          <span
            className={`inline-flex size-7 flex-none items-center justify-center rounded-full text-sm tracking-normal ${dunkel ? "bg-white text-aubergine" : "bg-aubergine text-white"}`}
          >
            {nummer}
          </span>
          {kopf}
        </span>
      ) : null}
      <div className="relative z-10 lg:max-w-[440px]">
        <h3 className="h3">{titel}</h3>
        <p
          className={`mt-2.5 leading-[1.55] ${dunkel ? "text-white/85" : "text-gedaempft"}`}
        >
          {text}
        </p>
        {punkte ? (
          <ul className="mt-3.5 grid gap-2.5">
            {punkte.map((punkt) => (
              <li key={punkt} className="flex gap-2.5 text-[15px] leading-normal">
                <Icon
                  name="haken"
                  size={20}
                  strich={1.5}
                  className="mt-px text-aubergine"
                />
                <span>{punkt}</span>
              </li>
            ))}
          </ul>
        ) : null}
        <Link
          href={href}
          aria-label={linkText}
          className={`mt-5 inline-flex size-11 items-center justify-center rounded-full ${dunkel ? "bg-white/12 hover:bg-white/20" : "bg-[#2A005114] text-aubergine hover:bg-[#2A005126]"}`}
        >
          <Icon name="pfeilHoch" />
        </Link>
      </div>
      {children}
    </li>
  );
}

const ZEILE = "mt-5 grid grid-cols-1 gap-5 lg:grid-cols-6";

export function Saeulen() {
  return (
    <ul className={`${ZEILE} mt-12!`}>
      <Kachel
        farbe="lavendel"
        nummer={1}
        kopf="Das Gespräch"
        titel="Eine KI, die zuhört und nachfragt."
        text="Du schreibst oder sprichst, evi fragt nach und hilft dir, zu sortieren, was dich beschäftigt – in deinem Tempo, auch nachts. Entwickelt im Austausch mit Psychotherapeut:innen, mit klaren Grenzen."
        href="/so-funktioniert-evi#kapitel-01"
        linkText="Mehr: Das Gespräch mit evi"
        className="lg:col-span-3 lg:min-h-[640px]"
      >
        <div
          aria-hidden="true"
          className="mt-6 flex items-end justify-center gap-4 lg:mt-auto"
        >
          <div className="h-60 overflow-hidden lg:h-80">
            <Telefon bild="sortieren" className="[--tel:.42] lg:[--tel:.5]" />
          </div>
          <div className="h-[270px] overflow-hidden lg:h-[360px]">
            <Telefon bild="sprechen" className="[--tel:.44] lg:[--tel:.52]" />
          </div>
        </div>
      </Kachel>
      <Kachel
        farbe="aubergine"
        nummer={2}
        kopf="Der Weg zur passenden Hilfe"
        titel="Angebote, die zu dir passen."
        text="evi kennt die Angebote, die es für dich gibt – von deinem Arbeitgeber, deiner Hochschule, deiner Krankenkasse und vor Ort – und schlägt dir vor, was zu dem passt, was dich gerade belastet. Wenn du lieber mit einem Menschen sprichst, vermittelt dir evi ein Gespräch mit den evi Guides. Beim nächsten Gespräch fragt evi nach, wie es war."
        href="/so-funktioniert-evi#kapitel-04"
        linkText="Mehr: Der Weg zur passenden Hilfe"
        className="lg:col-span-3 lg:min-h-[640px]"
      >
        <div
          aria-hidden="true"
          className="mt-6 h-[330px] overflow-hidden lg:mt-auto lg:h-[300px]"
        >
          <Telefon bild="hilfe" className="[--tel:.6] lg:[--tel:.56]" />
        </div>
      </Kachel>
    </ul>
  );
}

const NUTZENDE = ["#9C7FD8", "#C06FD2", "#E4519C", "#F5864A", "#7F6BD8"];

function FachlichBild() {
  return (
    <div
      aria-hidden="true"
      className="mt-6 mb-7 text-center lg:mt-auto lg:mb-8 lg:pt-6"
    >
      <span className="block text-xs font-semibold tracking-[.06em] text-aubergine-hell uppercase">
        Psychologie und Psychotherapie
      </span>
      <div className="mt-2 flex justify-center gap-2.5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="inline-flex size-[38px] items-center justify-center rounded-full bg-white text-aubergine shadow-[0_2px_8px_-4px_#2A005140]"
          >
            <Icon name="person" strich={1.6} />
          </span>
        ))}
      </div>
      <svg
        width="140"
        height="30"
        viewBox="0 0 140 30"
        fill="none"
        stroke="#C06FD2"
        strokeWidth="1.5"
        strokeDasharray="3 4"
        className="mx-auto mt-0.5 block"
      >
        <path d="M22 2C40 22 58 26 70 28M70 2v26M118 2C100 22 82 26 70 28" />
      </svg>
      <span className="inline-flex size-16 items-center justify-center rounded-full bg-white shadow-[0_8px_20px_-10px_#E4519C80]">
        <Image src="/bilder/evi-eule.png" alt="" width={50} height={36} />
      </span>
      <svg
        width="200"
        height="30"
        viewBox="0 0 200 30"
        fill="none"
        stroke="#C06FD2"
        strokeWidth="1.5"
        strokeDasharray="3 4"
        className="mx-auto block"
      >
        <path d="M100 2C80 6 40 10 16 28M100 2C90 8 70 14 58 28M100 2v26M100 2C110 8 130 14 142 28M100 2C120 6 160 10 184 28" />
      </svg>
      <div className="flex justify-center gap-3">
        {NUTZENDE.map((farbe) => (
          <span
            key={farbe}
            className="inline-flex size-7 items-center justify-center rounded-full text-white"
            style={{ background: farbe }}
          >
            <Icon name="person" size={14} strich={1.6} />
          </span>
        ))}
      </div>
      <span className="mt-2 block text-xs font-semibold tracking-[.06em] text-aubergine-hell uppercase">
        Menschen, die evi nutzen
      </span>
    </div>
  );
}

function WochenBild() {
  return (
    <div
      aria-hidden="true"
      className="mt-5 flex items-end gap-1.5 pt-6 pb-7 lg:mt-auto lg:pb-9"
    >
      <div>
        <div className="flex gap-1 lg:gap-[5px]">
          {Array.from({ length: 12 }, (_, i) => (
            <span
              key={i}
              className="block h-2.5 w-3.5 rounded-full bg-aubergine lg:w-4"
              style={{ opacity: 1 - i * 0.07 }}
            />
          ))}
        </div>
        <div className="mt-2 flex justify-between text-[13px] text-gedaempft">
          <span>Woche 1</span>
          <span>Woche 12</span>
        </div>
      </div>
      <svg
        width="34"
        height="52"
        viewBox="0 0 34 52"
        fill="none"
        stroke="#C06FD2"
        strokeWidth="1.5"
        strokeDasharray="3 4"
        className="mb-[22px] flex-none"
      >
        <path d="M2 48C16 46 22 26 30 6" />
      </svg>
      <Image
        src="/bilder/evi-eule.png"
        alt=""
        width={40}
        height={29}
        className="mb-[52px] flex-none"
      />
    </div>
  );
}

export function Grundsaetze() {
  return (
    <ul className={ZEILE}>
      <Kachel
        farbe="sand"
        titel="Fachlich fundiert"
        text="Das Wissen unserer Psychotherapeut:innen steckt in evi. Fachleute prüfen regelmäßig anonymisierte Gesprächsausschnitte nach festen Qualitätskriterien – nur mit deiner Zustimmung."
        href="/vertrauen#fachlich"
        linkText="Mehr: Fachlich fundiert"
        className="lg:col-span-2"
      >
        <FachlichBild />
      </Kachel>
      <Kachel
        farbe="violett"
        titel="Datenschutz und EU"
        text="In der EU gehostet. Deine Gespräche sind verschlüsselt. Was evi sich merkt, steuerst und löschst du selbst – oder du sprichst im Inkognito-Modus ganz ohne Erinnerung."
        href="/vertrauen#daten"
        linkText="Mehr: Datenschutz und EU"
        className="lg:col-span-2"
      >
        <div
          aria-hidden="true"
          className="mx-auto mt-6 mb-7 flex size-[140px] flex-col items-center justify-center rounded-full border border-white/20 bg-white/8 lg:my-auto"
        >
          <Icon name="ort" size={24} strich={1.6} />
          <span className="mt-1.5 text-2xl leading-tight font-bold">EU</span>
          <span className="mt-0.5 text-xs font-semibold tracking-[.08em] text-white/80 uppercase">
            Hosting
          </span>
        </div>
      </Kachel>
      <Kachel
        farbe="grenzen"
        titel="Ehrliche Grenzen"
        text="evi ist kein Krisendienst. Das sagen wir offen."
        punkte={[
          "evi stellt keine Diagnosen und ersetzt keine Behandlung.",
          "Wenn es akut wird, zeigt evi dir sofort Notruf und TelefonSeelsorge.",
        ]}
        href="/akute-hilfe"
        linkText="Mehr: Akute Hilfe"
        className="lg:col-span-2"
      >
        <div
          aria-hidden="true"
          className="mt-5 h-[250px] overflow-hidden lg:mt-auto lg:pt-5"
        >
          <div className="-mt-[70px]">
            <Telefon bild="krise" className="[--tel:.5]" />
          </div>
        </div>
      </Kachel>
      <Kachel
        farbe="rose"
        titel="Bleibt unter uns"
        text="Wer dir evi anbietet – ob Arbeitgeber, Hochschule oder Krankenkasse –, erfährt nicht, worüber du mit evi sprichst. Organisationen erhalten nur zusammengefasste Werte."
        href="/vertrauen#vertraulichkeit"
        linkText="Mehr: Bleibt unter uns"
        className="lg:col-span-3"
      >
        <div
          aria-hidden="true"
          className="mt-6 mb-7 text-center lg:mt-auto lg:mb-9"
        >
          <Icon
            name="schlossMitSchluesselloch"
            size={70}
            strich={1.2}
            className="mx-auto text-[#D97A8E]"
          />
          <span className="mt-2.5 block text-sm font-semibold text-[#8C2F45]">
            Keine Angaben zu einzelnen Personen
          </span>
        </div>
      </Kachel>
      <Kachel
        farbe="lavendel"
        titel="Gebaut, um dich loszulassen"
        text="Keine Punkte, keine Serien, keine Erinnerungen, die dich zurückholen sollen. Eine Begleitung ist auf bis zu zwölf Wochen angelegt – mit dem Ziel, dass du danach gut allein klarkommst."
        href="/so-funktioniert-evi#kapitel-05"
        linkText="Mehr: Gebaut, um dich loszulassen"
        className="lg:col-span-3"
      >
        <WochenBild />
      </Kachel>
    </ul>
  );
}
