import { AnfrageAbschnitt } from "@/components/anfrage/anfrage-abschnitt";
import { Partnerarten } from "@/components/partner/partnerarten";
import { Telefon } from "@/components/telefon/telefon";
import {
  Abschnitt,
  BildKopf,
  FragenAbschnitt,
  KnopfLink,
  Schritte,
  SymbolListe,
  TextLink,
  type Frage,
} from "@/components/ui/bausteine";
import { SUPPORT_EMAIL } from "@/lib/constants";
import { seitenMetadaten } from "@/lib/seiten";

export const metadata = seitenMetadaten("/partner");

const VORTEILE = [
  {
    titel: "Schneller in der Praxis",
    text: "Sie starten nicht bei null. evi läuft bereits und lässt sich auf Ihren Anwendungsfall zuschneiden.",
  },
  {
    titel: "Geteilter Aufwand",
    text: "Sie finanzieren Ihren Anwendungsfall, nicht die ganze Entwicklung eines Produkts.",
  },
  {
    titel: "Ihre Fachlichkeit im Mittelpunkt",
    text: "evi führt zu Ihrer Beratung und Ihren Leistungen. Ihre Anforderungen prägen, wie evi das tut.",
  },
];

const BEITRAEGE = [
  {
    titel: "Wir bringen ein",
    punkte: [
      "das Produkt evi und seine Weiterentwicklung",
      "Gesprächsführung, Sicherheitsregeln und Nutzerführung",
      "Einführung, Begleitung und Auswertung",
    ],
  },
  {
    titel: "Sie bringen ein",
    punkte: [
      "Anforderungen aus Ihrer Praxis",
      "eine Gruppe von Menschen, für die evi da sein soll",
      "eine benannte Ansprechperson",
      "ein gemeinsam vereinbartes Entwicklungsbudget",
    ],
  },
];

const FRAGEN: readonly Frage[] = [
  {
    frage: "Ist eine Entwicklungspartnerschaft kostenpflichtig?",
    antwort:
      "Ja. Entwicklungspartnerschaften sind eine vergütete Zusammenarbeit. Das Budget richtet sich nach Umfang, gewünschten Anpassungen und Dauer der Erprobung und wird gemeinsam festgelegt.",
  },
  {
    frage: "Wie weit ist evi heute?",
    antwort:
      "evi läuft als erste Version, die wir Ihnen im Gespräch zeigen. Mit unseren ersten Partnern bringen wir evi in die Praxis und entwickeln es für ihren Anwendungsfall weiter.",
  },
  {
    frage: "Konkurriert evi mit unserer Beratung?",
    antwort:
      "Nein. evi führt Menschen zu menschlicher Unterstützung hin und will sie nicht ersetzen. Gerade deshalb suchen wir Partner, die diese Unterstützung leisten.",
  },
  {
    frage: "Wie geht evi mit Daten Ihrer Klient:innen oder Versicherten um?",
    antwort:
      "Vertraulich und so sparsam wie möglich. Einzelne Gesprächsinhalte gibt evi nicht weiter. Die Einzelheiten regeln wir in der Vereinbarung.",
  },
];

/** Telefon, Pfeil, Angebot des Partners. */
function Einbindung() {
  return (
    <div>
      <div className="flex flex-col items-center justify-center md:flex-row">
        <Telefon
          bild="sit3"
          className="[--tel:.72] md:mx-0 lg:[--tel:.6] xl:[--tel:.7]"
        />
        <svg
          width="90"
          height="40"
          viewBox="0 0 90 40"
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="my-4 w-14 flex-none rotate-90 md:my-0 md:w-[90px] md:rotate-0 lg:w-12 xl:w-[90px]"
        >
          <path d="M4 20h76" strokeDasharray="4 5" />
          <path d="m74 14 6 6-6 6" />
        </svg>
        <div className="hell w-full max-w-[350px] flex-none rounded-karte bg-white p-6 text-tinte shadow-[0_30px_60px_-30px_#1c004099] md:w-[220px] lg:w-[170px] xl:w-[220px]">
          <span className="block text-[17px] font-semibold">Ihr Angebot</span>
          {["Beratung", "Programme", "Fachleute"].map((angebot) => (
            <span
              key={angebot}
              className="mt-3 block rounded-xl bg-sand px-3 py-2.5 text-sm text-gedaempft"
            >
              {angebot}
            </span>
          ))}
        </div>
      </div>
      <p className="mt-3.5 text-center text-sm leading-normal text-white/85">
        Beispielgespräch
      </p>
    </div>
  );
}

export default function PartnerSeite() {
  return (
    <>
      <BildKopf bild="dunkel" danach="weiss">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,434px)] xl:grid-cols-[minmax(0,1fr)_minmax(0,560px)] xl:gap-16">
          <div>
            <span className="dachzeile text-white/85">
              Entwicklungspartnerschaften
            </span>
            <h1 id="seite-titel" className="h1 mt-4">
              Bringen Sie evi in Ihr Angebot. Und gestalten Sie es mit.
            </h1>
            <p className="lauftext mt-6 text-white">
              Wir suchen wenige Partner, mit denen wir evi in ihr Angebot
              bringen, weiterentwickeln und gemeinsam auswerten. Für
              Organisationen, die Menschen mit psychischer Belastung schon heute
              unterstützen – und sie auch vor, zwischen und nach persönlichen
              Gesprächen erreichen wollen.
            </p>
            <div className="mt-8 flex flex-col gap-x-7 gap-y-3 md:flex-row md:flex-wrap md:items-center">
              <KnopfLink href="#anfrage" art="w">
                Partnerschaft besprechen
              </KnopfLink>
              <TextLink href="#ablauf" className="text-white">
                Wie eine Partnerschaft abläuft
              </TextLink>
            </div>
          </div>
          <Einbindung />
        </div>
      </BildKopf>

      <Abschnitt
        titelId="pa2-titel"
        flaeche="verlauf"
        breite="max-w-[720px]"
        wellen={{ unten: "creme" }}
      >
        <h2 id="pa2-titel" className="h2 lg:text-center">
          Menschen sprechen schon heute mit KI über ihre Sorgen.
        </h2>
        <p className="lauftext mt-5 lg:text-center">
          Die Frage ist nicht mehr, ob, sondern wo: in einem Allzweck-Chatbot
          oder in einer Umgebung, die für psychische Belastung gebaut ist, bei
          Krisenzeichen klar verweist und zu Ihren Fachleuten führt. evi soll
          diese Umgebung sein – als Ergänzung Ihrer Arbeit, nicht als Ersatz.
        </p>
      </Abschnitt>

      <Abschnitt id="modelle" titelId="pa3-titel">
        <h2 id="pa3-titel" className="h2">
          Was evi Ihrem Angebot hinzufügen kann.
        </h2>
        <p className="mt-3.5 text-[15px] leading-normal text-gedaempft">
          Mögliche Modelle der Zusammenarbeit, die wir mit Ihnen konkretisieren.
          Keine fertigen Produktzusagen.
        </p>
        <Partnerarten />
      </Abschnitt>

      <Abschnitt id="warum" titelId="pa4-titel" flaeche="weiss">
        <h2 id="pa4-titel" className="h2">
          Warum gemeinsam mit evi?
        </h2>
        <p className="lauftext mt-4 max-w-[680px]">
          Sie könnten eine eigene Lösung entwickeln lassen. Eine Partnerschaft
          mit uns hat drei Vorteile.
        </p>
        <div className="mt-10 grid items-start gap-7 md:grid-cols-3 lg:gap-10">
          {VORTEILE.map(({ titel, text }) => (
            <div key={titel} className="border-t border-[#2A005126] pt-6">
              <h3 className="h3">{titel}</h3>
              <p className="lauftext mt-2.5">{text}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 grid gap-8 rounded-karte border border-linie bg-creme px-5 py-6 md:grid-cols-2 lg:mt-14 lg:gap-12 lg:p-10">
          {BEITRAEGE.map(({ titel, punkte }) => (
            <div key={titel}>
              <h3 className="h3">{titel}</h3>
              <SymbolListe punkte={punkte} className="mt-[18px] gap-3.5" />
            </div>
          ))}
        </div>
      </Abschnitt>

      <Abschnitt
        id="ablauf"
        titelId="pa5-titel"
        flaeche="verlauf"
        wellen={{ oben: "weiss" }}
      >
        <h2 id="pa5-titel" className="h2">
          So entsteht eine Partnerschaft.
        </h2>
        <Schritte
          schritte={[
            {
              titel: "Erstgespräch",
              text: "In etwa 30 Minuten zeigen wir Ihnen evi und verstehen Ihr Angebot und Ihre Ziele.",
            },
            {
              titel: "Anwendungsfall festlegen",
              text: "In einem gemeinsamen Termin bestimmen wir, wofür evi bei Ihnen da sein soll und woran wir Erfolg messen.",
            },
            {
              titel: "Vereinbarung",
              text: "Umfang, Zeitraum, Beteiligung und Messgrößen halten wir schriftlich fest.",
            },
            {
              titel: "Entwickeln und erproben",
              text: "Wir bauen und erproben gemeinsam, mit festen Abstimmungen und offener Auswertung.",
            },
          ]}
        />
      </Abschnitt>

      <Abschnitt titelId="pa6-titel" flaeche="aubergine">
        <div className="grid items-center gap-7 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 id="pa6-titel" className="h2">
              Wirkung messen wir gemeinsam.
            </h2>
            <p className="lauftext mt-5 text-white/85">
              Mit jedem Partner legen wir vorab fest, woran wir Erfolg erkennen
              – und werten offen aus. So entsteht Wissen, das für Sie und für
              evi zählt.
            </p>
          </div>
          <div className="karte hell p-6 text-tinte lg:p-8">
            <SymbolListe
              className="gap-4"
              punkte={[
                "Nutzung und Erreichbarkeit",
                "Welche Angebote angenommen werden",
                "Wie Menschen sie erleben – evi fragt nach",
                "Rückmeldungen der Menschen, die evi nutzen",
              ]}
            />
          </div>
        </div>
      </Abschnitt>

      <FragenAbschnitt fragen={FRAGEN} />

      <AnfrageAbschnitt
        einstieg="partner"
        titel="Partnerschaft besprechen."
        text="Erzählen Sie uns von Ihrer Organisation und was Sie vorhaben. Tung Dao, verantwortlich für Partnerschaften, meldet sich persönlich bei Ihnen."
      >
        <p className="mt-5 leading-[1.55]">
          Lieber direkt einen Termin? Schreiben Sie an{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="link">
            {SUPPORT_EMAIL}
          </a>
          .
        </p>
      </AnfrageAbschnitt>
    </>
  );
}
