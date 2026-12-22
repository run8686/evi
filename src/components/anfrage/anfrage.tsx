"use client";

import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

import { TextLink } from "@/components/ui/bausteine";
import { Icon } from "@/components/ui/icons";
import {
  ARTEN,
  BKK,
  EINSTIEGE,
  FELDER,
  FUNKTIONEN,
  GROESSE_NA,
  GROESSEN,
  INTERESSEN,
  istFreemail,
  LAENGEN,
  pruefeAlle,
  pruefeFeld,
  VORAUSWAHL,
  type Einstieg,
  type Fehler,
  type Feld,
  type Werte,
} from "@/lib/anfrage/felder";
import { SUPPORT_EMAIL } from "@/lib/constants";
import { DATENSCHUTZ_EREIGNIS } from "./datenschutz-knopf";
import { FuerMich } from "./fuer-mich";

const LEER: Werte = {
  organisation: "",
  art: "",
  name: "",
  email: "",
  telefon: "",
  funktion: "",
  groesse: "",
  bkk: "",
  bkk_name: "",
  interesse: "",
  nachricht: "",
};

const TEXTE: Record<Einstieg, { knopf: string; platzhalter: string }> = {
  unternehmen: {
    knopf: "Frühen Zugang sichern",
    platzhalter:
      "Was möchten Sie mit evi erreichen? Welche Angebote gibt es bei Ihnen schon?",
  },
  partner: {
    knopf: "Partnerschaft besprechen",
    platzhalter: "Welches Angebot möchten Sie ergänzen, und für wen?",
  },
  forschung: {
    knopf: "Anfrage senden",
    platzhalter: "Worum geht es in Ihrem Vorhaben?",
  },
};

const DANACH = [
  "Wir lesen Ihre Anfrage und melden uns persönlich.",
  "Wir vereinbaren ein Gespräch von etwa 30 Minuten.",
  "Wir zeigen Ihnen evi und besprechen, was zu Ihnen passt.",
];

const LABEL = "block text-[15px] font-semibold";
const HINWEIS = "mt-1.5 text-sm leading-[1.45] text-gedaempft";

type Versand = "offen" | "sendet" | "fertig" | "gescheitert";

function Optional() {
  return <span className="font-normal text-gedaempft">(optional)</span>;
}

function Meldung({ feld, text }: { feld: Feld; text?: string }) {
  if (!text) return null;
  return (
    <p
      id={`err-${feld}`}
      className="mt-2 flex items-start gap-1.5 text-sm leading-[1.45] text-fehler"
    >
      <Icon name="fehler" size={16} className="mt-0.5" />
      <span>{text}</span>
    </p>
  );
}

const EINSTIEG_KNOPF =
  "min-h-11 flex-auto rounded-full px-3.5 text-[15px] font-semibold text-gedaempft aria-pressed:bg-white aria-pressed:text-aubergine aria-pressed:shadow-[0_1px_2px_#2A00511f]";

export function Anfrage({
  einstieg: start,
  mitFuerMich = false,
}: {
  einstieg: Einstieg;
  /** Bietet zusätzlich „Für mich selbst“ an: Auskunft statt Formular. */
  mitFuerMich?: boolean;
}) {
  const [einstieg, setEinstieg] = useState(start);
  const [fuerMich, setFuerMich] = useState(false);
  // interesse bleibt leer, bis es gewählt wird: Dann gilt die Vorauswahl.
  const [eingaben, setEingaben] = useState(LEER);
  const [fehler, setFehler] = useState<Fehler>({});
  const [anzahl, setAnzahl] = useState(0);
  const [freemail, setFreemail] = useState(false);
  const [versand, setVersand] = useState<Versand>("offen");

  const formular = useRef<HTMLFormElement>(null);
  const danke = useRef<HTMLHeadingElement>(null);
  const geladen = useRef(0);

  const werte: Werte = {
    ...eingaben,
    interesse: eingaben.interesse || VORAUSWAHL[einstieg],
  };

  useEffect(() => {
    geladen.current = performance.now();
    const datenschutz = () =>
      setEingaben((alt) => ({ ...alt, interesse: "datenschutz" }));
    const ausAdresse = requestAnimationFrame(() => {
      const anliegen = new URLSearchParams(window.location.search);
      if (anliegen.get("anliegen") === "datenschutz") datenschutz();
    });
    window.addEventListener(DATENSCHUTZ_EREIGNIS, datenschutz);
    return () => {
      cancelAnimationFrame(ausAdresse);
      window.removeEventListener(DATENSCHUTZ_EREIGNIS, datenschutz);
    };
  }, []);

  useEffect(() => {
    if (versand === "fertig") danke.current?.focus();
  }, [versand]);

  const setze = (feld: Feld, wert: string) => {
    setEingaben((alt) => ({ ...alt, [feld]: wert }));
    // Eine sichtbare Meldung verschwindet, sobald die Angabe stimmt.
    if (fehler[feld]) {
      setFehler((alt) => ({
        ...alt,
        [feld]: pruefeFeld(feld, wert, einstieg) ?? undefined,
      }));
    }
  };

  const verlasse = (feld: Feld) => {
    setFehler((alt) => ({
      ...alt,
      [feld]: pruefeFeld(feld, werte[feld], einstieg) ?? undefined,
    }));
    if (feld === "email") setFreemail(istFreemail(werte.email));
  };

  const wechsle = (neu: Einstieg) => {
    setFuerMich(false);
    if (neu === einstieg) return;
    setEinstieg(neu);
    setFehler({});
    setAnzahl(0);
    setEingaben((alt) => ({
      ...alt,
      interesse: alt.interesse === "datenschutz" ? alt.interesse : "",
      groesse:
        neu === "unternehmen" && alt.groesse === GROESSE_NA[0]
          ? ""
          : alt.groesse,
    }));
  };

  const zeigeFehler = (neu: Fehler) => {
    setFehler(neu);
    setAnzahl(Object.keys(neu).length);
    const erstes = FELDER.find((feld) => neu[feld]);
    if (erstes) {
      formular.current
        ?.querySelector<HTMLElement>(`[data-feld="${erstes}"]`)
        ?.focus();
    }
  };

  const sende = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (versand === "sendet") return;
    const website = new FormData(e.currentTarget).get("website");

    const gefunden = pruefeAlle(werte, einstieg);
    if (Object.keys(gefunden).length > 0) {
      setVersand("offen");
      zeigeFehler(gefunden);
      return;
    }

    setFehler({});
    setAnzahl(0);
    setVersand("sendet");
    try {
      const antwort = await fetch("/api/anfrage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...werte,
          einstieg,
          quelle: window.location.pathname,
          website,
          dauer_ms: Math.round(e.timeStamp - geladen.current),
        }),
      });
      if (antwort.ok) {
        setVersand("fertig");
        return;
      }
      if (antwort.status === 400) {
        const { fehler: vomServer } = (await antwort.json()) as {
          fehler?: Fehler;
        };
        if (vomServer) {
          setVersand("offen");
          zeigeFehler(vomServer);
          return;
        }
      }
      setVersand("gescheitert");
    } catch {
      setVersand("gescheitert");
    }
  };

  if (versand === "fertig") {
    return (
      <div className="animate-[v4fade_.25s_ease_both]">
        <h2
          ref={danke}
          tabIndex={-1}
          className="font-titel text-[28px] leading-[1.18] font-bold tracking-[-.03em] outline-none"
        >
          Danke, {werte.name.trim().split(/\s+/)[0]}. Ihre Anfrage ist
          angekommen.
        </h2>
        <p className="mt-4 text-[17px] leading-[1.55] break-words text-gedaempft">
          Wir melden uns persönlich bei Ihnen unter {werte.email.trim()}.
        </p>
        <p className="mt-7 text-[15px] font-semibold">So geht es weiter</p>
        <ol className="mt-3 grid gap-2.5 leading-normal">
          {DANACH.map((schritt, i) => (
            <li key={schritt} className="flex gap-3">
              <span
                aria-hidden="true"
                className="inline-flex size-7 flex-none items-center justify-center rounded-full bg-lavendel text-sm font-bold text-aubergine"
              >
                {i + 1}
              </span>
              <span>{schritt}</span>
            </li>
          ))}
        </ol>
        {einstieg === "unternehmen" ? (
          <p className="mt-5 rounded-xl bg-sand px-4 py-3.5 text-[15px] leading-[1.55]">
            Tipp: Wenn Sie Datenschutz oder Betriebsrat früh einbinden möchten,
            nennen Sie uns gern eine Ansprechperson.
          </p>
        ) : null}
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-1">
          <TextLink href="/">Zurück zur Startseite</TextLink>
          <TextLink href="/vertrauen">
            Mehr über Vertrauen und Sicherheit
          </TextLink>
        </div>
      </div>
    );
  }

  const unternehmen = einstieg === "unternehmen";

  /** Gemeinsame Attribute aller Eingaben eines Feldes. */
  const attribute = (feld: Feld, hilfe?: string) => ({
    "data-feld": feld,
    "aria-describedby":
      [hilfe, fehler[feld] ? `err-${feld}` : null].filter(Boolean).join(" ") ||
      undefined,
  });

  const eingabe = (feld: Feld, hilfe?: string) => ({
    ...attribute(feld, hilfe),
    id: `f-${feld}`,
    name: feld,
    value: werte[feld],
    className: "feld",
    "aria-invalid": fehler[feld] ? true : undefined,
    onChange: (e: { target: { value: string } }) =>
      setze(feld, e.target.value),
    onBlur: () => verlasse(feld),
  });

  const auswahl = (
    feld: Feld,
    label: string,
    optionen: readonly (readonly [string, string])[],
  ) => (
    <div className="mt-5">
      <label htmlFor={`f-${feld}`} className={LABEL}>
        {label}
      </label>
      <div className="relative">
        <select
          {...eingabe(feld)}
          aria-required="true"
          className="feld cursor-pointer appearance-none pr-11"
        >
          <option value="" disabled>
            Bitte auswählen
          </option>
          {optionen.map(([wert, text]) => (
            <option key={wert} value={wert}>
              {text}
            </option>
          ))}
        </select>
        <Icon
          name="runter"
          strich={2.2}
          className="pointer-events-none absolute right-4 bottom-[17px] text-aubergine"
        />
      </div>
      <Meldung feld={feld} text={fehler[feld]} />
    </div>
  );

  const pillen = (
    feld: Feld,
    label: ReactNode,
    optionen: readonly (readonly [string, string])[],
    hilfe?: string,
  ) => (
    <fieldset
      {...attribute(feld, hilfe ? `help-${feld}` : undefined)}
      tabIndex={-1}
      className="mt-[22px] min-w-0 rounded-xl"
    >
      <legend className={LABEL}>{label}</legend>
      {hilfe ? (
        <p id={`help-${feld}`} className={HINWEIS}>
          {hilfe}
        </p>
      ) : null}
      <div className="mt-2.5 flex flex-wrap gap-2">
        {optionen.map(([wert, text]) => (
          <button
            key={wert}
            type="button"
            aria-pressed={werte[feld] === wert}
            onClick={() => setze(feld, wert)}
            className={`min-h-11 rounded-full border-[1.5px] bg-white px-4 text-[15px] font-medium aria-pressed:border-aubergine aria-pressed:bg-aubergine aria-pressed:text-white ${fehler[feld] ? "border-fehler" : "border-[#2A005133]"}`}
          >
            {text}
          </button>
        ))}
      </div>
      <Meldung feld={feld} text={fehler[feld]} />
    </fieldset>
  );

  const felder = (
    <>
      {/* Honigtopf: für Menschen unsichtbar, Bots füllen ihn aus. */}
      <div aria-hidden="true" className="sr-only">
        <label htmlFor="f-website">Website</label>
        <input
          id="f-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="mt-5">
        <label htmlFor="f-organisation" className={LABEL}>
          Organisation
        </label>
        <input
          {...eingabe("organisation")}
          type="text"
          autoComplete="organization"
          aria-required="true"
          maxLength={LAENGEN.organisation}
          placeholder="Name Ihres Unternehmens oder Ihrer Organisation"
        />
        <Meldung feld="organisation" text={fehler.organisation} />
      </div>

      {einstieg === "partner"
        ? auswahl("art", "Art der Organisation", ARTEN)
        : null}

      <div className="mt-5">
        <label htmlFor="f-name" className={LABEL}>
          Vor- und Nachname
        </label>
        <input
          {...eingabe("name")}
          type="text"
          autoComplete="name"
          aria-required="true"
          maxLength={LAENGEN.name}
        />
        <Meldung feld="name" text={fehler.name} />
      </div>

      <div className="mt-5">
        <label htmlFor="f-email" className={LABEL}>
          Geschäftliche E-Mail
        </label>
        <input
          {...eingabe("email", "help-email")}
          type="email"
          autoComplete="email"
          aria-required="true"
          maxLength={LAENGEN.email}
          placeholder="name@organisation.de"
        />
        <p id="help-email" className={HINWEIS}>
          Wir antworten an diese Adresse.
        </p>
        <Meldung feld="email" text={fehler.email} />
        <div aria-live="polite">
          {freemail ? (
            <p className="mt-2 text-sm leading-[1.45] text-aubergine-hell">
              Wenn möglich, nutzen Sie bitte Ihre geschäftliche Adresse. Sie
              können aber auch so fortfahren.
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="f-telefon" className={LABEL}>
          Telefon <Optional />
        </label>
        <input
          {...eingabe("telefon", "help-telefon")}
          type="tel"
          autoComplete="tel"
          maxLength={LAENGEN.telefon}
        />
        <p id="help-telefon" className={HINWEIS}>
          Optional, falls Sie lieber telefonieren.
        </p>
        <Meldung feld="telefon" text={fehler.telefon} />
      </div>

      {auswahl("funktion", "Ihre Funktion", FUNKTIONEN)}

      {pillen(
        "groesse",
        unternehmen
          ? "Anzahl der Beschäftigten"
          : "Größe Ihrer Organisation (optional)",
        unternehmen ? GROESSEN : [...GROESSEN, GROESSE_NA],
      )}

      {unternehmen
        ? pillen(
            "bkk",
            "Hat Ihr Unternehmen eine eigene oder verbundene Betriebskrankenkasse? (optional)",
            BKK,
            "Es geht um eine BKK Ihres Unternehmens, nicht um Ihre persönliche Krankenversicherung.",
          )
        : null}

      {unternehmen && werte.bkk === "ja" ? (
        <div className="mt-5 animate-[v4fade_.2s_ease_both]">
          <label htmlFor="f-bkk_name" className={LABEL}>
            Name der Betriebskrankenkasse <Optional />
          </label>
          <input
            {...eingabe("bkk_name")}
            type="text"
            maxLength={LAENGEN.bkk_name}
            placeholder="z. B. BKK Ihres Unternehmens"
          />
          <Meldung feld="bkk_name" text={fehler.bkk_name} />
        </div>
      ) : null}

      {auswahl("interesse", "Ihr Interesse", INTERESSEN)}

      <div className="mt-5">
        <label htmlFor="f-nachricht" className={LABEL}>
          Nachricht <Optional />
        </label>
        <textarea
          {...eingabe("nachricht", "help-nachricht")}
          rows={4}
          maxLength={LAENGEN.nachricht}
          placeholder={TEXTE[einstieg].platzhalter}
          className="feld h-auto min-h-[120px] resize-y py-3.5 leading-normal"
        />
        <p id="help-nachricht" className={HINWEIS}>
          Bitte teilen Sie hier keine Gesundheitsinformationen.
        </p>
        <Meldung feld="nachricht" text={fehler.nachricht} />
      </div>

      <p className="mt-5 text-sm leading-[1.55] text-gedaempft">
        Wir nutzen Ihre Angaben nur, um Ihre Anfrage zu beantworten. Mehr in der{" "}
        <Link href="/datenschutz" className="link">
          Datenschutzerklärung
        </Link>
        .
      </p>

      <button
        type="submit"
        aria-disabled={versand === "sendet"}
        className="btn btn-p mt-5 flex min-h-13 w-full aria-disabled:opacity-70"
      >
        {versand === "sendet" ? "Wird gesendet …" : TEXTE[einstieg].knopf}
        <Icon name="pfeil" />
      </button>

      <div role="alert">
        {versand === "gescheitert" ? (
          <p className="mt-4 rounded-xl border border-[#B3261E40] bg-[#FCEEEE] px-4 py-3.5 text-[15px] leading-normal font-semibold text-[#8C1D18]">
            Das hat leider nicht geklappt. Bitte versuchen Sie es noch einmal
            oder schreiben Sie an{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`} className="underline">
              {SUPPORT_EMAIL}
            </a>
            .
          </p>
        ) : null}
      </div>
    </>
  );

  return (
    <form
      ref={formular}
      onSubmit={sende}
      noValidate
      aria-label="Frühen Zugang sichern"
    >
      {anzahl > 0 && !fuerMich ? (
        <div
          role="alert"
          className="mb-5 flex items-center gap-2.5 rounded-xl border border-[#B3261E40] bg-[#FCEEEE] px-4 py-3.5 text-[15px] font-semibold text-[#8C1D18]"
        >
          <Icon name="fehler" size={16} className="text-fehler" />
          <span>
            Bitte prüfen Sie {anzahl} {anzahl === 1 ? "Angabe" : "Angaben"}.
          </span>
        </div>
      ) : null}

      <fieldset className="min-w-0">
        <legend className={LABEL}>Worum geht es?</legend>
        <div className="mt-2.5 flex flex-wrap gap-1.5 rounded-[27px] bg-sand p-[5px]">
          {EINSTIEGE.map(([wert, text]) => (
            <button
              key={wert}
              type="button"
              aria-pressed={!fuerMich && wert === einstieg}
              onClick={() => wechsle(wert)}
              className={EINSTIEG_KNOPF}
            >
              {text}
            </button>
          ))}
          {mitFuerMich ? (
            <button
              type="button"
              aria-pressed={fuerMich}
              onClick={() => setFuerMich(true)}
              className={EINSTIEG_KNOPF}
            >
              Für mich selbst
            </button>
          ) : null}
        </div>
      </fieldset>

      {fuerMich ? <FuerMich /> : felder}
    </form>
  );
}
