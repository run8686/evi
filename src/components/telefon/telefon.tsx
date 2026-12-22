"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { Icon, type IconName } from "@/components/ui/icons";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import { useSichtbar } from "@/lib/hooks/use-sichtbar";
import {
  gespraech,
  istGespraech,
  SPRACHBEISPIEL,
  type GespraechsBild,
  type TelefonBild,
  type Zeile,
} from "./gespraeche";

export type Modus = "text" | "sprache";

const EINBLENDEN = "animate-[v4in_.2s_ease_both]";

type Props = {
  bild: TelefonBild;
  modus?: Modus;
  /** Ohne Angabe startet das Gespräch, sobald das Telefon halb sichtbar ist. */
  play?: boolean;
  /** Größe über --tel, z. B. "[--tel:.8] lg:[--tel:.84]". */
  className?: string;
};

/**
 * Telefon mit den Screens aus „evi Pilotentwurf – Screens“ (390 × 844),
 * je Einsatzort verkleinert.
 */
export function Telefon({ bild, modus = "text", play, className = "" }: Props) {
  const rahmen = useRef<HTMLDivElement>(null);
  const sichtbar = useSichtbar(rahmen);
  const laeuft = play ?? sichtbar;

  let inhalt: ReactNode;
  if (istGespraech(bild)) {
    // Der Schlüssel setzt den Ablauf zurück, wenn Situation oder Modus wechseln.
    inhalt = (
      <Gespraech
        key={`${bild}-${modus}`}
        bild={bild}
        modus={modus}
        laeuft={laeuft}
      />
    );
  } else if (bild === "sprechen") inhalt = <Sprachbeispiel />;
  else if (bild === "hilfe") inhalt = <Hilfe />;
  else if (bild === "merken") inhalt = <Merken />;
  else if (bild === "krise") inhalt = <Krise />;
  else inhalt = <Privat />;

  return (
    <div ref={rahmen} className={`hell telefon-rahmen ${className}`}>
      <div
        role="group"
        aria-label="Beispielgespräch mit evi"
        className="h-[862px] w-[408px] rounded-[58px] bg-white p-[9px] text-left font-titel text-[#1C1B1B] shadow-[0_40px_80px_-40px_#2A005159,0_0_0_1px_#2A00511a] [text-shadow:none]"
      >
        <div className="relative flex size-full flex-col overflow-hidden rounded-[49px] bg-[#F9F8F4]">
          <Statusleiste />
          {inhalt}
        </div>
      </div>
    </div>
  );
}

function Statusleiste() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-x-0 top-0 z-10 flex h-[50px] items-center justify-between px-8 text-[15px] font-semibold"
    >
      9:41
      <svg width="46" height="12" viewBox="0 0 46 12" fill="currentColor">
        <rect y="7" width="3" height="5" rx="1" />
        <rect x="4.5" y="4.5" width="3" height="7.5" rx="1" />
        <rect x="9" y="2" width="3" height="10" rx="1" />
        <rect x="13.5" width="3" height="12" rx="1" />
        <rect
          x="22.6"
          y=".6"
          width="20"
          height="10.8"
          rx="3"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          opacity=".45"
        />
        <rect x="24.4" y="2.4" width="16.4" height="7.2" rx="1.6" />
        <rect x="44" y="4" width="1.6" height="4" rx=".8" opacity=".45" />
      </svg>
    </div>
  );
}

function RunderKnopf({ icon }: { icon: IconName }) {
  return (
    <span className="inline-flex size-10 flex-none items-center justify-center rounded-full bg-[#EFEDE8]">
      <Icon name={icon} size={20} strich={2.2} />
    </span>
  );
}

function Titel({ children }: { children: ReactNode }) {
  return (
    <span className="block text-[28px] leading-[34px] font-bold tracking-[-.02em]">
      {children}
    </span>
  );
}

type Stand = { anzahl: number; tippt: boolean; fertig: boolean };

/** Lässt die Zeilen eines Gesprächs genau einmal nacheinander erscheinen. */
function useAblauf(anzahl: number, sprache: boolean, laeuft: boolean): Stand {
  const ruhig = useReducedMotion();
  const [stand, setStand] = useState<Stand>({
    anzahl: 0,
    tippt: !sprache,
    fertig: false,
  });

  useEffect(() => {
    if (ruhig || !laeuft) return;
    const wecker: ReturnType<typeof setTimeout>[] = [];
    let t = 0;
    const dann = (pause: number, neu: Partial<Stand>) => {
      t += pause;
      wecker.push(setTimeout(() => setStand((s) => ({ ...s, ...neu })), t));
    };
    for (let i = 1; i <= anzahl; i++) {
      dann(sprache ? 900 : 600, { anzahl: i, tippt: false });
      if (i < anzahl) dann(sprache ? 1300 : 450, { tippt: !sprache });
    }
    dann(450, { fertig: true });
    return () => wecker.forEach(clearTimeout);
  }, [anzahl, sprache, laeuft, ruhig]);

  if (ruhig) return { anzahl, tippt: false, fertig: true };
  return laeuft ? stand : { anzahl: 0, tippt: false, fertig: false };
}

function Gespraech({
  bild,
  modus,
  laeuft,
}: {
  bild: GespraechsBild;
  modus: Modus;
  laeuft: boolean;
}) {
  const { zeilen, schritt, hilfen } = gespraech(bild);
  const sprache = modus === "sprache";
  const { anzahl, tippt, fertig } = useAblauf(zeilen.length, sprache, laeuft);

  if (sprache) {
    return (
      <Sprachansicht
        zeilen={zeilen.slice(0, anzahl)}
        sekunden={anzahl * 11}
        wellen={laeuft && anzahl < zeilen.length}
      />
    );
  }

  return (
    <>
      <div className="flex flex-none items-center gap-2.5 px-4 pt-[54px] pb-2">
        <RunderKnopf icon="links" />
        <span className="flex-1 text-center">
          <span className="block text-[15.5px] leading-5 font-bold">
            Neues Gespräch
          </span>
          <span className="block text-[12.5px] leading-4 text-[#666666]">
            Persönlich · Schreiben
          </span>
        </span>
        <span className="text-[#2A0150]">
          <RunderKnopf icon="hoerer" />
        </span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-hidden px-4 pt-2">
        {zeilen.slice(0, anzahl).map(({ von, text }, i) => (
          <div
            key={text}
            className={`flex flex-none flex-col ${EINBLENDEN} ${
              von === "du" ? "items-end" : "items-start"
            }`}
          >
            <span
              className={`max-w-[84%] px-4 py-3 text-[15.5px] leading-[23px] ${
                von === "du"
                  ? "rounded-[22px_22px_6px_22px] bg-[#F1F0FB]"
                  : "rounded-[22px_22px_22px_6px] border border-[#E4E1DC] bg-white"
              }`}
            >
              {text}
            </span>
            {i === zeilen.length - 1 ? (
              <span className="mt-1 px-1.5 py-1 text-[13px] leading-4 font-semibold text-[#4A58D6]">
                Warum diese Antwort?
              </span>
            ) : null}
          </div>
        ))}
        {tippt && anzahl < zeilen.length ? (
          <TippPunkte von={zeilen[anzahl].von} />
        ) : null}
        {schritt && fertig ? (
          <div
            className={`flex-none rounded-[22px] border-[1.5px] border-[#5B52BF] bg-white p-4 ${EINBLENDEN}`}
          >
            <span className="block text-[15.5px] leading-5 font-bold">
              Dein nächster Schritt
            </span>
            <span className="mt-1 block text-sm leading-5 text-[#444748]">
              Heute Abend den einen Gedanken aufschreiben, der am lautesten ist.
              Mehr nicht.
            </span>
          </div>
        ) : null}
        {hilfen && fertig ? (
          <div className={`flex flex-none flex-wrap gap-2 ${EINBLENDEN}`}>
            {[
              "Beratung über den Arbeitgeber",
              "Hausarztpraxis",
              "Psychotherapeutische Sprechstunde",
            ].map((text) => (
              <span
                key={text}
                className="inline-flex h-9 items-center rounded-full border border-[#C4C7C7] bg-white px-3.5 text-[13.5px] font-semibold"
              >
                {text}
              </span>
            ))}
          </div>
        ) : null}
      </div>
      <div className="flex flex-none items-center gap-2 px-4 pt-2 pb-[30px]">
        <span className="flex h-[52px] min-w-0 flex-1 items-center rounded-full border border-[#E4E1DC] bg-white px-[18px] text-[15.5px] text-[#666666]">
          Nachricht schreiben …
        </span>
        <span className="inline-flex size-[52px] flex-none items-center justify-center rounded-full border border-[#E4E1DC] bg-white text-[#2A0150]">
          <Icon name="mikrofon" size={20} />
        </span>
        <span className="app-knopf inline-flex size-[52px] flex-none items-center justify-center rounded-full">
          <Icon name="senden" size={20} strich={2.2} />
        </span>
      </div>
    </>
  );
}

function TippPunkte({ von }: { von: Zeile["von"] }) {
  return (
    <div
      aria-hidden="true"
      className={`inline-flex flex-none gap-[5px] rounded-[20px] px-4 py-3.5 ${
        von === "du"
          ? "self-end bg-[#F1F0FB]"
          : "self-start border border-[#E4E1DC] bg-white"
      }`}
    >
      {[0, 150, 300].map((ms) => (
        <span
          key={ms}
          className="size-[7px] animate-[v4dot_1.2s_ease-in-out_infinite] rounded-full bg-[#5B52BF]"
          style={{ animationDelay: `${ms}ms` }}
        />
      ))}
    </div>
  );
}

const WELLEN = [8, 14, 10, 16, 7];

function uhrzeit(sekunden: number): string {
  const zwei = (n: number) => String(n).padStart(2, "0");
  return `${zwei(Math.floor(sekunden / 60))}:${zwei(sekunden % 60)}`;
}

function Sprachansicht({
  zeilen,
  sekunden,
  wellen,
}: {
  zeilen: readonly Zeile[];
  sekunden: number;
  wellen: boolean;
}) {
  const letzte = zeilen.at(-1);
  const davor = zeilen.at(-2);
  return (
    <div className="app-anruf flex size-full flex-col px-6 pt-[58px] pb-9">
      <div className="flex flex-none items-center justify-between">
        <span className="inline-flex size-9 items-center justify-center rounded-full bg-[#EFEDE8]">
          <Icon name="runter" strich={2.2} />
        </span>
        <span className="inline-flex h-9 items-center rounded-full bg-[#EFEDE8] px-3.5 text-sm font-semibold">
          Akute Hilfe
        </span>
      </div>
      <div className="mt-1.5 flex flex-none flex-col items-center">
        <span className="relative flex h-[104px] w-[210px] items-center justify-center">
          <span className="absolute h-24 w-[190px] rounded-full bg-[radial-gradient(closest-side,#FF8A5C4d,#DE48AA29_55%,#DE48AA00)] blur-[10px]" />
          <Image
            src="/bilder/evi-logo.png"
            alt="evi"
            width={196}
            height={89}
            className="relative"
          />
        </span>
        <span className="mt-2 text-[15px] leading-5 whitespace-nowrap text-[#5E5A54]">
          Sprachgespräch · Persönlich · {uhrzeit(sekunden)}
        </span>
      </div>
      <div
        aria-live="polite"
        className="flex min-h-0 flex-1 flex-col justify-center"
      >
        <div className="mb-3.5 flex items-center justify-center gap-2.5 text-sm leading-5 font-semibold text-[#2A0150]">
          <span aria-hidden="true" className="flex h-4 items-center gap-[3px]">
            {WELLEN.map((hoehe, i) => (
              <span
                key={i}
                className="block w-[3px] animate-[v5wave_1.1s_ease-in-out_infinite] rounded-[2px] bg-[linear-gradient(180deg,#F0569E,#7B5CFF)]"
                style={{
                  height: hoehe,
                  animationDelay: `${i * -150}ms`,
                  animationPlayState: wellen ? "running" : "paused",
                }}
              />
            ))}
          </span>
          {letzte?.von === "evi" ? "evi spricht …" : "Ich höre zu …"}
        </div>
        {letzte ? (
          <>
            <div className="rounded-[22px] bg-white px-5 py-[18px] shadow-[0_1px_2px_#1C1B1B0a,0_8px_24px_#2A01500f]">
              {davor ? (
                <div className="mb-3.5 text-[#6B6760]">
                  <Sprecher von={davor.von} />
                  <span className="block text-[15px] leading-[22px]">
                    {davor.text}
                  </span>
                </div>
              ) : null}
              <div key={letzte.text} className="animate-[v4in_.25s_ease]">
                <span className="text-[#4A3FB0]">
                  <Sprecher von={letzte.von} />
                </span>
                <span className="block text-[21px] leading-[29px] font-semibold tracking-[-.01em]">
                  {letzte.text}
                </span>
              </div>
            </div>
            <span className="mt-3 px-1 text-sm leading-5 font-semibold text-[#4A58D6]">
              Untertitel ausblenden
            </span>
          </>
        ) : null}
      </div>
      <div className="grid flex-none grid-cols-4 gap-2 text-center text-[12.5px] leading-4 text-[#5E5A54]">
        <AnrufKnopf icon="tastatur" text="Schreiben" />
        <AnrufKnopf icon="mikrofon" text="Stumm" />
        <AnrufKnopf
          icon="lautsprecher"
          text="Lautsprecher"
          farbe="bg-[#2A0150] text-white"
        />
        <AnrufKnopf
          icon="auflegen"
          text="Beenden"
          farbe="bg-[#E5484D] text-white"
        />
      </div>
    </div>
  );
}

function Sprecher({ von }: { von: Zeile["von"] }) {
  return (
    <span className="mb-1.5 block text-xs leading-4 font-bold tracking-[.06em] uppercase">
      {von === "du" ? "Du" : "evi"}
    </span>
  );
}

function AnrufKnopf({
  icon,
  text,
  farbe = "bg-[#EFEDE8] text-[#1C1B1B]",
}: {
  icon: IconName;
  text: string;
  farbe?: string;
}) {
  return (
    <span className="flex flex-col items-center gap-2">
      <span
        className={`inline-flex size-16 items-center justify-center rounded-full ${farbe}`}
      >
        <Icon name={icon} size={24} />
      </span>
      {text}
    </span>
  );
}

/** Zählt jede Sekunde hoch; steht bei reduzierter Bewegung still. */
function useSekunden(start: number): number {
  const ruhig = useReducedMotion();
  const [sekunden, setSekunden] = useState(start);
  useEffect(() => {
    if (ruhig) return;
    const takt = setInterval(() => setSekunden((s) => s + 1), 1000);
    return () => clearInterval(takt);
  }, [ruhig]);
  return ruhig ? start : sekunden;
}

function Sprachbeispiel() {
  const sekunden = useSekunden(134);
  return (
    <Sprachansicht zeilen={SPRACHBEISPIEL} sekunden={sekunden} wellen={false} />
  );
}

const HILFEARTEN = [
  {
    titel: "Angebote meiner Organisation",
    text: "Was deine Organisation bereitstellt",
  },
  { titel: "Beratung", text: "Vertraulich, telefonisch, online oder vor Ort" },
  {
    titel: "Ärztliche Hilfe",
    text: "Hausarztpraxis oder ärztlicher Bereitschaftsdienst",
  },
  { titel: "Psychotherapie", text: "Wege zu einem Erstgespräch" },
] as const;

function Hilfe() {
  return (
    <>
      <div className="flex-1 px-6 pt-16">
        <Titel>Hilfe finden</Titel>
        <p className="mt-2.5 text-base leading-6 text-[#666666]">
          Wähle, welche Art Unterstützung du suchst. Du siehst vor der Suche
          genau, welche Angaben verwendet werden.
        </p>
        <div className="mt-[18px] flex items-center gap-3 rounded-[20px] border-[1.5px] border-[#2A0150] bg-white p-4 text-[#2A0150]">
          <span className="flex-1">
            <span className="block text-base leading-5 font-bold">
              Akute Hilfe
            </span>
            <span className="mt-0.5 block text-sm leading-5 text-[#444748]">
              Sofort, ohne Suche oder Anmeldung
            </span>
          </span>
          <Icon name="pfeil" />
        </div>
        <div className="mt-3.5 flex flex-col gap-2">
          {HILFEARTEN.map(({ titel, text }) => (
            <div
              key={titel}
              className="flex items-center gap-3 rounded-[20px] border border-[#E4E1DC] bg-white px-4 py-[15px]"
            >
              <span className="flex-1">
                <span className="block text-[15.5px] leading-5 font-bold">
                  {titel}
                </span>
                <span className="mt-0.5 block text-sm leading-5 text-[#666666]">
                  {text}
                </span>
              </span>
              <Icon name="pfeil" className="text-[#2A0150]" />
            </div>
          ))}
        </div>
      </div>
      <Navigation />
    </>
  );
}

function Navigation() {
  return (
    <div className="flex flex-none items-start justify-around border-t border-[#E4E1DC] bg-white px-1.5 pt-2 pb-[26px] text-[11.5px] leading-4 font-semibold text-[#6B665F]">
      <NavPunkt icon="haus" text="Start" />
      <NavPunkt icon="sprechblase" text="Gespräche" />
      <span className="-mt-[30px] flex size-[68px] items-center justify-center rounded-full bg-white shadow-[0_10px_26px_#DE48AA59,0_0_0_5px_#F9F8F4]">
        <Image src="/bilder/evi-eule.png" alt="" width={54} height={39} />
      </span>
      <NavPunkt icon="herz" text="Hilfe" aktiv />
      <NavPunkt icon="menue" text="Mehr" />
    </div>
  );
}

function NavPunkt({
  icon,
  text,
  aktiv = false,
}: {
  icon: IconName;
  text: string;
  aktiv?: boolean;
}) {
  return (
    <span
      className={`flex w-[66px] flex-col items-center gap-[3px] ${aktiv ? "text-[#2A0150]" : ""}`}
    >
      <Icon name={icon} size={24} />
      {text}
    </span>
  );
}

/** Im Pilotentwurf nur als Menüpunkt, hier aus dessen Bausteinen ergänzt. */
function Merken() {
  return (
    <div className="flex size-full animate-[v4fade_.25s_ease_both] flex-col px-6 pt-[54px]">
      <RunderKnopf icon="links" />
      <div className="mt-[22px]">
        <Titel>Was evi sich merkt</Titel>
      </div>
      <p className="mt-2.5 text-base leading-6 text-[#666666]">
        Du siehst, was evi sich merkt, und kannst jede Erinnerung löschen.
      </p>
      <div className="mt-[18px] flex flex-col gap-2">
        {[
          "Abende nach Teammeetings sind oft schwer.",
          "Spaziergänge helfen dir beim Abschalten.",
          "Du möchtest mit deiner Teamleitung sprechen.",
        ].map((text) => (
          <div
            key={text}
            className="flex items-center gap-3 rounded-[20px] border border-[#E4E1DC] bg-white p-4"
          >
            <span className="flex-1 text-[15.5px] leading-[23px]">{text}</span>
            <Icon name="papierkorb" size={20} className="text-[#2A0150]" />
          </div>
        ))}
      </div>
      <div className="mt-3.5 flex items-center gap-3 rounded-[20px] bg-[#EFEDE8] p-4">
        <span className="flex-1">
          <span className="block text-[15.5px] leading-5 font-bold">
            Inkognito
          </span>
          <span className="mt-0.5 block text-sm leading-5 text-[#444748]">
            evi merkt sich nichts aus diesem Gespräch
          </span>
        </span>
        <span className="relative h-7 w-[46px] flex-none rounded-full bg-[#8A857E]">
          <span className="absolute top-[3px] left-[3px] size-[22px] rounded-full bg-white" />
        </span>
      </div>
    </div>
  );
}

function Krise() {
  return (
    <div className="flex size-full animate-[v4fade_.25s_ease_both] flex-col px-6 pt-[54px] pb-[34px]">
      <RunderKnopf icon="schliessen" />
      <div className="mt-[22px]">
        <Titel>
          Hol dir jetzt direkte Hilfe. Du musst das nicht allein schaffen.
        </Titel>
      </div>
      <div className="mt-6 rounded-3xl border-[1.5px] border-[#2A0150] bg-white p-5">
        <p className="text-base leading-6 font-semibold">
          Wenn du oder jemand anderes gerade in Lebensgefahr ist, ruf jetzt 112
          an.
        </p>
        <span className="mt-4 flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#2A0150] text-[17px] font-semibold text-white">
          <Icon name="hoerer" size={20} />
          112 anrufen
        </span>
      </div>
      <p className="mt-7 mb-2.5 text-sm leading-5 font-semibold text-[#666666]">
        Wenn du mit jemandem sprechen möchtest
      </p>
      <div className="flex flex-col gap-2">
        <Kontakt
          titel="TelefonSeelsorge"
          text="0800 111 0 111 · kostenfrei"
          knopf="Anrufen"
        />
        <Kontakt
          titel="Vertrauensperson kontaktieren"
          text="Aus deinen Kontakten wählen"
          knopf="Öffnen"
        />
      </div>
      <p className="mt-auto text-center text-sm leading-5 text-[#666666]">
        evi kann keinen Notruf für dich auslösen.
      </p>
    </div>
  );
}

function Kontakt({
  titel,
  text,
  knopf,
}: {
  titel: string;
  text: string;
  knopf: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-[20px] border border-[#E4E1DC] bg-white px-4 py-3.5">
      <span className="flex-1">
        <span className="block text-[15.5px] leading-5 font-bold">{titel}</span>
        <span className="mt-0.5 block text-sm leading-5 text-[#666666]">
          {text}
        </span>
      </span>
      <span className="inline-flex h-10 items-center rounded-full border border-[#C4C7C7] px-3.5 text-sm font-semibold">
        {knopf}
      </span>
    </div>
  );
}

/** Wechselt alle vier Sekunden zwischen Erinnerungen und Krisenansicht. */
function Privat() {
  const sekunden = useSekunden(0);
  return sekunden % 8 < 4 ? <Merken /> : <Krise />;
}
