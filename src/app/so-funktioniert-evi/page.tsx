import Link from "next/link";

import { Kapitel } from "@/components/produkt/kapitel";
import { LinkKopieren } from "@/components/produkt/link-kopieren";
import {
  Abschnitt,
  BildKopf,
  FragenAbschnitt,
  TextLink,
  type Frage,
} from "@/components/ui/bausteine";
import { seitenMetadaten } from "@/lib/seiten";

export const metadata = seitenMetadaten("/so-funktioniert-evi");

const VERGLEICH = [
  {
    titel: "Allzweck-Chatbots",
    punkte: [
      "für viele Aufgaben gemacht",
      "neigen dazu, zuzustimmen",
      "kennen die Hilfe vor Ort nicht",
      "nicht eigens für psychische Belastung entwickelt",
    ],
  },
  {
    titel: "evi",
    evi: true,
    punkte: [
      "für mentale Gesundheit gebaut",
      "fragt nach und bietet andere Blickwinkel an",
      "zeigt Wege zu Menschen, auch zu Angeboten deines Arbeitgebers",
      "Grenzen, die wir mit Fachleuten erarbeiten, und ein klarer Weg in Krisen",
    ],
  },
];

const FRAGEN: readonly Frage[] = [
  {
    frage: "Warum stimmt evi mir nicht einfach zu?",
    antwort:
      "Weil Zustimmung allein selten weiterhilft. evi nimmt ernst, wie es dir geht, fragt aber nach und bietet andere Blickwinkel an. So kommst du zu eigenen Antworten.",
  },
  {
    frage: "Wer steckt fachlich hinter evi?",
    antwort:
      "Wir entwickeln evi im Austausch mit einer Psychologin und zwei Psychotherapeut:innen. Sie beraten uns dazu, wie evi Gespräche führt, wo seine Grenzen liegen und wann evi auf Menschen verweist.",
  },
  {
    frage: "Was passiert, wenn es mir richtig schlecht geht?",
    antwort: (
      <>
        Wenn es akut wird, sagt evi das klar und zeigt dir sofort, wer jetzt
        hilft: den Notruf 112 und die TelefonSeelsorge unter 0800 111 0 111,
        rund um die Uhr und kostenlos. Alle Angebote findest du unter{" "}
        <Link href="/akute-hilfe" className="link">
          Akute Hilfe
        </Link>
        .
      </>
    ),
  },
  {
    frage: "Merkt sich evi, was ich erzähle?",
    antwort:
      "Nur wenn du das möchtest. Du siehst, was evi sich gemerkt hat, und kannst es löschen. Im Inkognito-Modus merkt sich evi nichts.",
  },
  {
    frage: "Was passiert mit meinen Daten?",
    antwort: (
      <>
        Deine Gespräche werden verschlüsselt übertragen und gespeichert und in
        der EU gehostet. Wir speichern so wenig wie möglich, nutzen deine
        Gespräche nicht für Werbung und verkaufen keine Daten. Wie evi mit Daten
        umgeht, erklären wir unter{" "}
        <Link href="/vertrauen" className="link">
          Vertrauen und Sicherheit
        </Link>
        .
      </>
    ),
  },
];

export default function ProduktSeite() {
  return (
    <>
      <BildKopf bild="warm">
        <span className="dachzeile text-white/85">So funktioniert evi</span>
        <h1 id="seite-titel" className="h1 mt-4 max-w-[900px]">
          Ein Gespräch, das dich weiterbringt.
        </h1>
        <p className="vorspann mt-5 max-w-[680px]">
          Sprechen oder schreiben, sortieren, verstehen, den nächsten Schritt
          finden. So arbeitet evi.
        </p>
      </BildKopf>

      <Kapitel />

      <Abschnitt
        id="vergleich"
        titelId="vergleich-titel"
        flaeche="verlauf"
        wellen={{ oben: "creme", unten: "sand" }}
        breite="max-w-[1000px]"
      >
        <h2 id="vergleich-titel" className="h2">
          Entwickelt für Gespräche, die dich weiterbringen.
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {VERGLEICH.map(({ titel, punkte, evi }) => (
            <div
              key={titel}
              className={`karte p-6 lg:p-8 ${evi ? "shadow-[0_24px_50px_-28px_#5b4bd680]" : "bg-white/55"}`}
            >
              <h3 className={`h3 ${evi ? "text-aubergine" : ""}`}>{titel}</h3>
              <ul className="mt-4">
                {punkte.map((punkt) => (
                  <li
                    key={punkt}
                    className={`border-t border-linie-stark py-3.5 text-[17px] leading-normal ${evi ? "" : "text-gedaempft"}`}
                  >
                    {punkt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-6 text-[15px] leading-normal text-gedaempft">
          Wir wollen nicht schlechtreden, was andere bauen. Allzweck-Chatbots
          sind nur für etwas anderes gemacht.
        </p>
      </Abschnitt>

      <FragenAbschnitt fragen={FRAGEN} flaeche="sand" />

      <Abschnitt
        titelId="abschluss-titel"
        flaeche="lavendel"
        breite="max-w-[820px]"
      >
        <h2 id="abschluss-titel" className="h2 lg:text-center">
          Neugierig geworden?
        </h2>
        <p className="lauftext mt-4 max-w-[620px] lg:mx-auto lg:text-center">
          evi kommt über Arbeitgeber und Partnerorganisationen zu den Menschen.
          Wenn du dir evi bei deinem Arbeitgeber wünschst, schick ihm diesen
          Link.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-x-7 gap-y-4 md:flex-row md:flex-wrap">
          <LinkKopieren />
          <TextLink href="/kontakt">
            Für Organisationen: Frühen Zugang sichern
          </TextLink>
        </div>
      </Abschnitt>
    </>
  );
}
