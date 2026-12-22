import { Telefon } from "@/components/telefon/telefon";
import {
  Abschnitt,
  BildKopf,
  KnopfLink,
  SymbolListe,
} from "@/components/ui/bausteine";
import { Icon } from "@/components/ui/icons";
import { seitenMetadaten } from "@/lib/seiten";

export const metadata = seitenMetadaten("/vertrauen");

const KURZFASSUNG = [
  {
    href: "#vertraulichkeit",
    titel: "Organisationen sehen keine Inhalte.",
    text: "Nur zusammengefasste Werte, nie Angaben zu einzelnen Personen.",
  },
  {
    href: "#daten",
    titel: "In der EU, verschlüsselt.",
    text: "In der EU gehostet, mit europäischen KI-Modellen. Gespräche werden verschlüsselt übertragen und gespeichert.",
  },
  {
    href: "#daten",
    titel: "Kontrolle bei den Nutzer:innen.",
    text: "Was evi sich merkt, lässt sich einsehen und löschen – oder man spricht im Inkognito-Modus ganz ohne Erinnerung.",
  },
  {
    href: "#grenzen",
    titel: "Klare Grenzen.",
    text: "Keine Diagnose, keine Behandlung, kein Krisendienst.",
  },
  {
    href: "#fachlich",
    titel: "Fachleute prüfen mit.",
    text: "Anonymisierte Gesprächsausschnitte, nach festen Qualitätskriterien, nur mit Zustimmung.",
  },
];

/** Fragen ohne Antwort bleiben ausgeblendet, bis das Team sie beantwortet hat. */
const DATEN_FRAGEN: readonly { frage: string; antwort?: string }[] = [
  {
    frage: "Welche KI nutzt evi?",
    antwort:
      "evi nutzt Sprachmodelle europäischer Anbieter, darunter Mistral, und ist in der EU gehostet.",
  },
  {
    frage: "Was wird gespeichert?",
    antwort:
      "So wenig wie möglich. Gespräche werden verschlüsselt übertragen und gespeichert. Erinnerungen speichert evi nur, wenn Nutzer:innen das möchten, im Inkognito-Modus gar nicht.",
  },
  {
    frage: "Werden Daten verkauft oder für Werbung genutzt?",
    antwort: "Nein.",
  },
  { frage: "Werden Gespräche zum Training von KI-Modellen verwendet?" },
  {
    frage: "Wer kann Gespräche lesen?",
    antwort:
      "Organisationen nie. Zur Qualitätssicherung prüfen Fachleute regelmäßig anonymisierte Gesprächsausschnitte nach festen Kriterien – nur, wenn Nutzer:innen dem zugestimmt haben.",
  },
  { frage: "Was passiert mit Sprachaufnahmen?" },
];

const GRUNDSAETZE = [
  ["Datensparsam.", "Wir speichern nur, was evi für die Begleitung braucht."],
  [
    "Europäisch.",
    "In der EU gehostet, mit europäischen KI-Modellen, verschlüsselt.",
  ],
  [
    "Zweckgebunden.",
    "Gespräche dienen nur der Begleitung – nicht Werbung, nicht dem Verkauf.",
  ],
];

const SCHMAL = "max-w-[880px]";

export default function VertrauenSeite() {
  return (
    <>
      <BildKopf bild="dunkel" danach="weiss">
        <span className="dachzeile text-white/85">
          Vertrauen und Sicherheit
        </span>
        <h1 id="seite-titel" className="h1 mt-4 max-w-[900px]">
          Vertrauen ist die Grundlage von evi.
        </h1>
        <p className="vorspann mt-5 max-w-[680px]">
          Wer über Belastendes spricht, muss sich sicher fühlen. Hier erklären
          wir, wie evi mit Daten, KI und Krisen umgeht.
        </p>
      </BildKopf>

      <Abschnitt titelId="kurz-titel" flaeche="weiss" breite={SCHMAL}>
        <h2 id="kurz-titel" className="h2">
          Die Kurzfassung
        </h2>
        <ul className="mt-8 border-b border-linie-stark">
          {KURZFASSUNG.map(({ href, titel, text }) => (
            <li key={titel} className="border-t border-linie-stark">
              <a
                href={href}
                className="flex min-h-16 items-center justify-between gap-5 py-[18px] hover:underline hover:underline-offset-4"
              >
                <span className="text-[17px] leading-normal lg:text-lg">
                  <strong>{titel}</strong>{" "}
                  <span className="text-gedaempft">{text}</span>
                </span>
                <Icon name="pfeil" className="text-aubergine" />
              </a>
            </li>
          ))}
        </ul>
      </Abschnitt>

      <Abschnitt
        id="daten"
        titelId="daten-titel"
        flaeche="verlauf"
        breite={SCHMAL}
        wellen={{ oben: "weiss", unten: "weiss" }}
      >
        <h2 id="daten-titel" className="h2">
          Daten und KI
        </h2>
        <div className="mt-7 border-b border-linie-stark">
          {DATEN_FRAGEN.map(({ frage, antwort }) => (
            <div
              key={frage}
              className="border-t border-linie-stark py-6"
              hidden={!antwort}
              data-launch-blocker={antwort ? undefined : "true"}
            >
              <h3 className="h3">{frage}</h3>
              {antwort ? <p className="lauftext mt-2">{antwort}</p> : null}
            </div>
          ))}
        </div>
      </Abschnitt>

      <Abschnitt
        id="vertraulichkeit"
        titelId="vtr-titel"
        flaeche="weiss"
        breite={SCHMAL}
      >
        <h2 id="vtr-titel" className="h2">
          Was Organisationen sehen – und was nicht
        </h2>
        <div className="mt-10 grid items-start gap-9 md:grid-cols-2 lg:gap-12">
          <div>
            <h3 className="h3">Organisationen sehen</h3>
            <SymbolListe
              className="mt-[18px] gap-3.5"
              punkte={[
                "wie viele Beschäftigte evi insgesamt nutzen",
                "welche Arten von Hilfe insgesamt gefunden wurden",
                "nur zusammengefasste Werte für größere Gruppen",
              ]}
            />
          </div>
          <div>
            <h3 className="h3">Organisationen sehen nie</h3>
            <SymbolListe
              icon="verborgen"
              className="mt-[18px] gap-3.5"
              punkte={[
                "wer evi nutzt",
                "worüber gesprochen wird",
                "Angaben zu einzelnen Personen",
              ]}
            />
          </div>
        </div>
      </Abschnitt>

      <Abschnitt
        id="fachlich"
        titelId="fach-titel"
        flaeche="aubergine"
        breite={SCHMAL}
      >
        <h2 id="fach-titel" className="h2">
          Fachliche Mitwirkung
        </h2>
        <p className="lauftext mt-4 text-white/85">
          Wir entwickeln evi im Austausch mit einer Psychologin und zwei
          Psychotherapeut:innen. Sie beraten uns dazu, wie evi Gespräche führt,
          wo seine Grenzen liegen und wann evi auf Menschen verweist.
        </p>
        <p className="lauftext mt-3 text-white/85">
          Menschen prüfen mit: Fachleute sehen sich regelmäßig anonymisierte
          Gesprächsausschnitte an und bewerten sie nach festen
          Qualitätskriterien. Das geschieht nur, wenn Nutzer:innen zugestimmt
          haben.
        </p>
      </Abschnitt>

      <Abschnitt id="grenzen" titelId="grenzen-titel">
        <div className="grid items-center gap-9 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-24">
          <div>
            <h2 id="grenzen-titel" className="h2">
              Was evi nicht ist – und was in Krisen passiert.
            </h2>
            <SymbolListe
              icon="minus"
              className="mt-6 gap-2.5"
              punkte={[
                "keine Diagnose",
                "keine Behandlung oder Therapie",
                "kein Krisendienst",
                "nur für Erwachsene ab 18 Jahren",
              ]}
            />
            <p className="lauftext mt-6">
              Bei Hinweisen auf eine akute Krise sagt evi das offen und zeigt
              sofort den Notruf 112 und die TelefonSeelsorge.
            </p>
          </div>
          <div>
            <Telefon bild="krise" className="[--tel:.72] lg:[--tel:.6]" />
            <p className="mt-3.5 text-center text-sm leading-normal text-gedaempft">
              Beispielansicht aus der App
            </p>
          </div>
        </div>
      </Abschnitt>

      <Abschnitt
        titelId="grund-titel"
        flaeche="verlauf"
        wellen={{ oben: "creme", unten: "sand" }}
      >
        <h2 id="grund-titel" className="h2">
          Unsere Grundsätze für Daten
        </h2>
        <div className="mt-8 grid items-start gap-6 md:grid-cols-3 lg:gap-10">
          {GRUNDSAETZE.map(([titel, text]) => (
            <p key={titel} className="lauftext">
              <strong className="text-tinte">{titel}</strong> {text}
            </p>
          ))}
        </div>
      </Abschnitt>

      <Abschnitt titelId="unterl-titel" flaeche="sand" breite={SCHMAL}>
        <h2 id="unterl-titel" className="h2">
          Für Datenschutz und Betriebsrat
        </h2>
        <p className="lauftext mt-4 max-w-[680px]">
          Für Organisationen klären wir Datenverarbeitung, technische Maßnahmen
          und Auswertung vor dem Start im Detail.
        </p>
        <KnopfLink
          href="/kontakt?anliegen=datenschutz"
          art="p"
          className="mt-7"
        >
          Fragen zu Datenschutz klären
        </KnopfLink>
      </Abschnitt>
    </>
  );
}
