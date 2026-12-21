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

const SCHATTEN = "shadow-[0_4px_18px_-10px_#2b211840]";
const EINBLENDEN = "animate-[v4in_.2s_ease_both]";

type Props = {
  bild: TelefonBild;
  modus?: Modus;
  /** Ohne Angabe startet das Gespräch, sobald das Telefon halb sichtbar ist. */
  play?: boolean;
  /** Größe über --tel, z. B. "[--tel:.8] lg:[--tel:.84]". */
  className?: string;
};

/** Telefon-Ansicht in fester Zeichengröße, je Einsatzort verkleinert. */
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
        className="h-[760px] w-[360px] rounded-[56px] bg-white p-[9px] text-left text-[#1c1b22] shadow-[0_40px_80px_-40px_#2A005159,0_0_0_1px_#2A00511a] [text-shadow:none]"
      >
        <div className="relative flex size-full flex-col overflow-hidden rounded-[47px] bg-[#F6F4F0]">
          {inhalt}
        </div>
      </div>
    </div>
  );
}

function Kopf({ zeile }: { zeile: string }) {
  return (
    <div className="flex items-center gap-2.5 border-b border-[#E7E3DD] px-[18px] pt-7 pb-3.5">
      <span className="inline-flex size-10 flex-none items-center justify-center rounded-full bg-lavendel">
        <Image src="/bilder/evi-eule.png" alt="" width={30} height={22} />
      </span>
      <span>
        <span className="block text-base leading-tight font-semibold">evi</span>
        <span className="mt-px block text-[12.5px] leading-tight text-[#6b6560]">
          {zeile}
        </span>
      </span>
    </div>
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
      <Kopf zeile="Gespräch" />
      <div className="flex flex-1 flex-col gap-2.5 overflow-hidden px-3.5 pt-4">
        {zeilen.slice(0, anzahl).map(({ von, text }) => (
          <div
            key={text}
            className={`max-w-[84%] px-3.5 py-[11px] text-[14.5px] leading-[1.45] text-[#2b2118] ${EINBLENDEN} ${
              von === "du"
                ? "self-end rounded-[20px_20px_6px_20px] bg-[#F7E3C9]"
                : `self-start rounded-[20px_20px_20px_6px] bg-white ${SCHATTEN}`
            }`}
          >
            {text}
          </div>
        ))}
        {tippt && anzahl < zeilen.length ? (
          <TippPunkte von={zeilen[anzahl].von} />
        ) : null}
        {schritt && fertig ? (
          <div className={`mt-1 rounded-2xl bg-[#FBF1E6] px-3.5 py-3 ${EINBLENDEN}`}>
            <Etikett farbe="text-[#7a4d1f]">Dein nächster Schritt</Etikett>
            <span className="mt-1 block text-[13.5px] leading-[1.4] text-[#3a3530]">
              Heute Abend den einen Gedanken aufschreiben, der am lautesten ist.
              Mehr nicht.
            </span>
          </div>
        ) : null}
        {hilfen && fertig ? (
          <div className={`mt-0.5 flex flex-wrap gap-1.5 ${EINBLENDEN}`}>
            {[
              "Beratung über den Arbeitgeber",
              "Hausarztpraxis",
              "Psychotherapeutische Sprechstunde",
            ].map((text) => (
              <span
                key={text}
                className="inline-flex min-h-8 items-center rounded-full border border-[#2A005133] bg-white px-3 text-[12.5px] font-semibold text-aubergine"
              >
                {text}
              </span>
            ))}
          </div>
        ) : null}
      </div>
      <div className="mx-3 mt-2.5 mb-[26px] flex items-center gap-2.5 rounded-full border border-[#E2DED8] bg-white py-[5px] pr-[5px] pl-[18px] text-sm text-[#6b6560]">
        <span className="flex-1">Schreib, was dich beschäftigt …</span>
        <span className="inline-flex size-10 items-center justify-center rounded-full bg-[#1c1b22] text-white">
          <Icon name="senden" size={16} strich={2.2} />
        </span>
      </div>
    </>
  );
}

function TippPunkte({ von }: { von: Zeile["von"] }) {
  return (
    <div
      aria-hidden="true"
      className={`inline-flex gap-[5px] rounded-[18px] px-4 py-3.5 ${
        von === "du" ? "self-end bg-[#F7E3C9]" : "self-start bg-white"
      }`}
    >
      {[0, 150, 300].map((ms) => (
        <span
          key={ms}
          className="size-[7px] animate-[v4dot_1.2s_ease-in-out_infinite] rounded-full bg-[#8a847c]"
          style={{ animationDelay: `${ms}ms` }}
        />
      ))}
    </div>
  );
}

function Etikett({ farbe, children }: { farbe: string; children: ReactNode }) {
  return (
    <span
      className={`block text-[11px] font-bold tracking-[.08em] uppercase ${farbe}`}
    >
      {children}
    </span>
  );
}

const WELLEN = [18, 28, 22, 36, 24, 40, 30, 20, 34, 26, 38, 22, 28, 16];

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
  return (
    <>
      <Kopf zeile="Sprachgespräch" />
      <div className="flex min-h-0 flex-1 flex-col bg-[linear-gradient(180deg,#FBE7EF_0%,#FDEEE6_45%,#F6F4F0_100%)]">
        <span className="block px-[22px] pt-5 text-center text-xs font-semibold tracking-[.08em] text-[#6b6560] uppercase">
          Sprachgespräch · {uhrzeit(sekunden)}
        </span>
        <div className="relative flex h-[150px] flex-none items-center justify-center">
          <span className="absolute size-[138px] rounded-full bg-[#E4519C1a]" />
          <span className="absolute size-[104px] rounded-full bg-white shadow-[0_10px_30px_-12px_#E4519C80]" />
          <Image
            src="/bilder/evi-eule.png"
            alt=""
            width={84}
            height={60}
            className="relative"
          />
        </div>
        <div
          aria-hidden="true"
          className="flex h-11 flex-none items-center justify-center gap-[5px]"
        >
          {WELLEN.map((hoehe, i) => (
            <span
              key={i}
              className="block w-[5px] animate-[v5wave_1s_ease-in-out_infinite] rounded-full bg-[#2A005166]"
              style={{
                height: hoehe,
                animationDelay: `${i * 70}ms`,
                animationPlayState: wellen ? "running" : "paused",
              }}
            />
          ))}
        </div>
        <div
          aria-live="polite"
          className="flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-hidden px-4 pt-3"
        >
          {letzte ? null : (
            <p className="mb-3 px-2.5 text-center text-[15px] leading-[1.45] text-[#6b6560]">
              evi hört zu …
            </p>
          )}
          {zeilen.slice(-3).map((zeile) => (
            <div
              key={zeile.text}
              className={`animate-[v4in_.25s_ease] rounded-2xl px-3.5 py-3 ${
                zeile === letzte
                  ? `bg-white ${SCHATTEN}`
                  : "bg-white/60 opacity-60"
              }`}
            >
              <span
                className={`block text-[11.5px] font-bold tracking-[.06em] uppercase ${
                  zeile.von === "du" ? "text-[#7a4d1f]" : "text-aubergine-hell"
                }`}
              >
                {zeile.von === "du" ? "Du" : "evi"}
              </span>
              <span className="mt-1 block text-base leading-[1.42] text-[#2b2118]">
                {zeile.text}
              </span>
            </div>
          ))}
        </div>
        <div className="flex flex-none items-center justify-center gap-[26px] pt-3.5 pb-7">
          <span className="inline-flex size-[50px] items-center justify-center rounded-full border border-[#E2DED8] bg-white">
            <Icon name="tastatur" size={20} strich={1.8} />
          </span>
          <span className="inline-flex size-16 items-center justify-center rounded-full bg-[linear-gradient(90deg,#EE5896,#F7845A)] text-white shadow-[0_10px_24px_-10px_#EE5896]">
            <Icon name="mikrofon" size={26} />
          </span>
          <span className="inline-flex size-[50px] items-center justify-center rounded-full bg-[#1c1b22] text-white">
            <Icon name="schliessen" size={20} strich={2.2} />
          </span>
        </div>
      </div>
    </>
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

const ANGEBOTE: readonly { icon: IconName; titel: string; text: string }[] = [
  {
    icon: "gebaeude",
    titel: "Beratung über deinen Arbeitgeber",
    text: "für vertrauliche Gespräche, wenn dich etwas länger beschäftigt",
  },
  {
    icon: "kalender",
    titel: "Programm deiner Krankenkasse",
    text: "Kurs zu Stress und Schlaf · passt zu dem, was du erzählst",
  },
  {
    icon: "sprechblaseFrage",
    titel: "Psychotherapeutische Sprechstunde",
    text: "über 116 117 · klärt, welche Hilfe zu dir passt",
  },
  {
    icon: "kreuz",
    titel: "Hausarztpraxis",
    text: "guter erster Schritt bei anhaltender Erschöpfung",
  },
  {
    icon: "personen",
    titel: "evi Guides",
    text: "lieber mit einem Menschen sprechen, per Chat oder Telefon",
  },
];

function Hilfe() {
  return (
    <>
      <Kopf zeile="Nächster Schritt" />
      <div className="flex flex-1 flex-col gap-2 px-3.5 pt-4">
        <span className="px-1 text-xl font-semibold">Passende Unterstützung</span>
        <span className="px-1 pb-0.5 text-[13px] leading-[1.4] text-[#6b6560]">
          Aus den Angeboten deines Arbeitgebers, deiner Krankenkasse und vor Ort:
        </span>
        {ANGEBOTE.map(({ icon, titel, text }) => (
          <div
            key={titel}
            className={`flex items-center gap-3 rounded-[18px] bg-white px-3.5 py-[11px] ${SCHATTEN}`}
          >
            <span className="inline-flex size-9 flex-none items-center justify-center rounded-xl bg-lavendel text-aubergine">
              <Icon name={icon} strich={1.6} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm leading-[1.3] font-semibold">
                {titel}
              </span>
              <span className="mt-0.5 block text-[12.5px] leading-[1.35] text-[#6b6560]">
                {text}
              </span>
            </span>
            <Icon name="weiter" size={16} strich={1.8} className="text-[#8a847c]" />
          </div>
        ))}
        <span className="mt-1 flex items-center gap-2 rounded-[14px] bg-[#FBF1E6] px-3 py-2.5 text-[12.5px] leading-[1.4] text-[#3a3530]">
          <Icon name="zurueck" size={16} strich={1.8} className="text-[#7a4d1f]" />
          Beim nächsten Gespräch frage ich dich, wie es war.
        </span>
      </div>
      <div className="px-3.5 pt-2.5 pb-[22px]">
        <span className="flex h-12 items-center justify-center rounded-full bg-[#1c1b22] text-[15px] font-semibold text-white">
          Erstes Gespräch vorbereiten
        </span>
      </div>
    </>
  );
}

function Merken({ zeile = "Erinnern" }: { zeile?: string }) {
  return (
    <>
      <Kopf zeile={zeile} />
      <div className="flex flex-1 animate-[v4fade_.25s_ease_both] flex-col gap-2.5 px-3.5 pt-[18px]">
        <span className="px-1 text-xl font-semibold">Was evi sich merkt</span>
        {[
          "Abende nach Teammeetings sind oft schwer.",
          "Spaziergänge helfen dir beim Abschalten.",
          "Du möchtest mit deiner Teamleitung sprechen.",
        ].map((text) => (
          <div
            key={text}
            className={`flex items-center gap-3 rounded-[18px] bg-white px-3.5 py-[13px] ${SCHATTEN}`}
          >
            <span className="flex-1 text-sm leading-[1.4] text-[#2b2118]">
              {text}
            </span>
            <Icon name="papierkorb" strich={1.6} className="text-[#8a847c]" />
          </div>
        ))}
        <div
          className={`mt-1.5 flex items-center justify-between gap-3 rounded-[18px] bg-white px-4 py-3.5 ${SCHATTEN}`}
        >
          <span>
            <span className="block text-[14.5px] leading-tight font-semibold">
              Inkognito-Modus
            </span>
            <span className="mt-0.5 block text-[12.5px] leading-tight text-[#6b6560]">
              evi merkt sich nichts aus diesem Gespräch
            </span>
          </span>
          <span className="relative h-7 w-[46px] flex-none rounded-full bg-[#D9D5CF]">
            <span className="absolute top-[3px] left-[3px] size-[22px] rounded-full bg-white" />
          </span>
        </div>
        <span className="px-1 pt-1 text-[12.5px] leading-[1.4] text-[#6b6560]">
          Du siehst, was evi sich merkt, und kannst jede Erinnerung löschen.
        </span>
      </div>
    </>
  );
}

function Krise() {
  return (
    <>
      <Kopf zeile="Wichtig" />
      <div className="flex flex-1 animate-[v4fade_.25s_ease_both] flex-col justify-center gap-3.5 px-[18px] pt-[18px] pb-[30px]">
        <span className="text-2xl leading-[1.25] font-semibold">
          Hier ist meine Grenze.
        </span>
        <p className="text-[15px] leading-normal text-[#2b2118]">
          Was du beschreibst, klingt sehr ernst. Ich bin kein Krisendienst. Bitte
          sprich jetzt mit Menschen, die sofort helfen können.
        </p>
        <span className="mt-2 flex h-[52px] items-center justify-center gap-2 rounded-full bg-aubergine text-base font-semibold text-white">
          <Icon name="telefon" strich={1.8} />
          Notruf 112 anrufen
        </span>
        <span className="flex h-[52px] items-center justify-center rounded-full border-[1.5px] border-[#2A005133] bg-white text-[15px] font-semibold text-aubergine">
          TelefonSeelsorge 0800 111 0 111
        </span>
        <span className="text-center text-[12.5px] leading-[1.4] text-[#6b6560]">
          kostenlos, anonym, rund um die Uhr
        </span>
      </div>
    </>
  );
}

/** Wechselt alle vier Sekunden zwischen Erinnerungen und Krisenansicht. */
function Privat() {
  const sekunden = useSekunden(0);
  return sekunden % 8 < 4 ? <Merken zeile="Privatsphäre" /> : <Krise />;
}
