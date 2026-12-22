import Image from "next/image";

import { AnfrageAbschnitt } from "@/components/anfrage/anfrage-abschnitt";
import { DatenschutzKnopf } from "@/components/anfrage/datenschutz-knopf";
import { Telefon } from "@/components/telefon/telefon";
import {
  Abschnitt,
  BildKopf,
  FragenAbschnitt,
  KnopfLink,
  Merkmale,
  Schritte,
  SymbolListe,
  TextLink,
  type Frage,
} from "@/components/ui/bausteine";
import { seitenMetadaten } from "@/lib/seiten";

export const metadata = seitenMetadaten("/unternehmen");

const ZAHLEN = [
  {
    zahl: "34,2 Tage",
    text: "dauert eine Krankschreibung wegen psychischer Erkrankungen im Schnitt.",
    quelle: "DAK-Psychreport 2026, Daten 2025",
    href: "https://www.dak.de/dak/unternehmen/reporte-forschung/psychreport-2026_163000",
  },
  {
    zahl: "Platz 1",
    text: "Psychische Erkrankungen waren im ersten Halbjahr 2026 erstmals die häufigste Ursache für Fehltage.",
    quelle: "DAK-Gesundheitsanalyse, 1. Halbjahr 2026",
    href: "https://www.dak.de/presse/bundesthemen/gesundheitsreport/krankenstand-im-ersten-halbjahr-2026-leicht-gesunken_223354",
  },
];

const FRAGEN: readonly Frage[] = [
  {
    frage: "Was kostet evi?",
    antwort:
      "Das hängt von der Zahl Ihrer Beschäftigten und vom Umfang ab. Die Konditionen nennen wir Ihnen im ersten Gespräch.",
  },
  {
    frage: "Ab welcher Größe ist evi sinnvoll?",
    antwort:
      "evi entfaltet seinen Nutzen besonders dort, wo es bereits Angebote gibt, die besser erreicht werden sollen – häufig ab etwa 50 Beschäftigten. Sprechen Sie uns aber auch als kleineres Unternehmen gern an.",
  },
  {
    frage: "Ersetzt evi unsere Mitarbeiterberatung?",
    antwort:
      "Nein. evi führt zu Ihrer Mitarbeiterberatung hin und kann den ersten Schritt erleichtern. Die Beratung selbst bleibt bei Ihrem Anbieter.",
  },
  {
    frage: "Muss der Betriebsrat zustimmen?",
    antwort:
      "Das hängt von Ihrer Situation ab und sollte mit Ihrem Betriebsrat geklärt werden. Wir empfehlen, ihn früh einzubeziehen, und stellen Ihnen die nötigen Informationen bereit.",
  },
  {
    frage: "Können Beschäftigte über evi auch mit einem Menschen sprechen?",
    antwort:
      "Ja. Über die evi Guides vermittelt evi auf Wunsch ein Gespräch mit geschulten Menschen unserer Partner. Gibt es bei Ihnen eine Mitarbeiterberatung, führt evi zuerst dorthin. Umfang und Konditionen besprechen wir im ersten Gespräch.",
  },
  {
    frage: "Wo werden die Daten verarbeitet?",
    antwort:
      "In der EU, mit europäischen KI-Modellen. Gespräche werden verschlüsselt übertragen und gespeichert. Die Einzelheiten besprechen wir mit Ihrem Datenschutz vor dem Start.",
  },
];

const ANGEBOTE = [
  "Ihre Mitarbeiterberatung",
  "Ihr Betriebsarzt",
  "Ihre BKK",
  "Hausarztpraxis",
  "Psychotherapeutische Sprechstunde",
];

/** evi in der Mitte, davon ausgehend die vorhandenen Angebote. */
function AngeboteBild() {
  return (
    <div
      aria-hidden="true"
      className="mt-9 lg:mt-0 lg:flex lg:items-center lg:justify-center"
    >
      <span className="inline-flex size-24 flex-none items-center justify-center rounded-full bg-white lg:size-[120px]">
        <Image
          src="/bilder/evi-logo.png"
          alt=""
          width={480}
          height={217}
          sizes="96px"
          className="w-[76px] lg:w-24"
        />
      </span>
      <svg
        width="120"
        height="268"
        viewBox="0 0 120 268"
        fill="none"
        stroke="#ffffff66"
        strokeWidth="1.5"
        strokeDasharray="4 5"
        className="hidden w-[60px] flex-none lg:block xl:w-[120px]"
        preserveAspectRatio="none"
      >
        <path d="M4 134C60 134 70 22 116 22M4 134C60 134 70 78 116 78M4 134H116M4 134C60 134 70 190 116 190M4 134C60 134 70 246 116 246" />
      </svg>
      <ul className="mt-5 grid justify-items-start gap-2.5 lg:mt-0 lg:justify-items-stretch lg:gap-3">
        {ANGEBOTE.map((angebot) => (
          <li
            key={angebot}
            className="flex min-h-11 items-center rounded-full border border-white/25 bg-white/8 px-[18px] text-sm font-medium lg:text-[15px]"
          >
            {angebot}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function UnternehmenSeite() {
  return (
    <>
      <BildKopf bild="warm" danach="weiss">
        <div className="grid items-center gap-11 lg:grid-cols-[minmax(0,1fr)_302px] lg:gap-14 xl:grid-cols-[minmax(0,1fr)_340px] xl:gap-24">
          <div>
            <span className="dachzeile text-white/85">evi für Unternehmen</span>
            <h1 id="seite-titel" className="h1 mt-4">
              Ihre Gesundheits&shy;angebote sind da. evi hilft, dass sie
              ankommen.
            </h1>
            <p className="lauftext mt-6 text-white">
              Viele Beschäftigte holen sich erst Hilfe, wenn es schon schwer ist
              – oder wissen nicht, was ihnen zusteht. evi gibt ihnen einen
              vertraulichen Ort, um früh zu sortieren, was sie belastet, und
              führt sie zu den Angeboten, die Sie bereits bereitstellen.
            </p>
            <div className="mt-8 flex flex-col gap-x-7 gap-y-3 md:flex-row md:flex-wrap md:items-center">
              <KnopfLink href="#anfrage" art="w">
                Frühen Zugang sichern
              </KnopfLink>
              <TextLink href="#vertraulichkeit" className="text-white">
                So schützt evi die Vertraulichkeit
              </TextLink>
            </div>
            <p className="mt-5 text-[15px] leading-normal text-white/95">
              Wir führen evi gerade mit ersten Unternehmen ein. Umfang und Start
              planen wir gemeinsam mit Ihnen.
            </p>
          </div>
          <div>
            <Telefon bild="sit3" className="[--tel:.8] lg:[--tel:.84]" />
            <p className="mt-3.5 text-center text-sm leading-normal text-white/85">
              Beispielgespräch
            </p>
          </div>
        </div>
      </BildKopf>

      <Abschnitt titelId="u2-titel" flaeche="weiss" breite="max-w-[1000px]">
        <h2 id="u2-titel" className="h2">
          Hilfe gibt es. Sie wird nur selten früh genutzt.
        </h2>
        <p className="lauftext mt-5 max-w-[760px]">
          Mitarbeiterberatung, Betriebsarzt, Angebote der Krankenkasse: Viele
          Unternehmen bieten bereits Unterstützung an. Doch wer belastet ist,
          sucht oft spät, schämt sich, oder weiß nicht, wo er anfangen soll.
        </p>
        <div className="mt-12 grid items-start gap-7 md:grid-cols-2 md:gap-12">
          {ZAHLEN.map(({ zahl, text, quelle, href }) => (
            <div
              key={zahl}
              className="border-t border-[#2A005126] pt-7 lg:pt-8 lg:pr-2"
            >
              <span className="block font-titel text-5xl leading-none font-bold tracking-[-.035em] text-aubergine lg:text-[64px]">
                {zahl}
              </span>
              <p className="mt-3.5 text-lg leading-normal">{text}</p>
              <p className="mt-2.5 text-sm leading-[1.45] text-gedaempft">
                Quelle:{" "}
                <a href={href} className="underline">
                  {quelle}
                </a>
              </p>
            </div>
          ))}
        </div>
        <div className="mt-14 lg:mt-20">
          <h3 className="h2 evi-farben">Deshalb kommt evi ins Spiel.</h3>
          <p className="mt-4 max-w-[760px] text-xl leading-normal lg:text-2xl">
            Weil Hilfe nur wirkt, wenn sie ankommt. evi ist rund um die Uhr
            erreichbar, hilft früh zu sortieren, was belastet, und führt
            vertraulich zu den Angeboten, die es schon gibt.
          </p>
        </div>
      </Abschnitt>

      <Abschnitt
        titelId="u3-titel"
        flaeche="verlauf"
        wellen={{ oben: "weiss" }}
      >
        <h2 id="u3-titel" className="h2">
          Früher ansprechbar. Besser vernetzt. Vertraulich.
        </h2>
        <Merkmale
          punkte={[
            {
              icon: "uhr",
              titel: "Früher ansprechbar",
              text: "Rund um die Uhr, ohne Termin, per Sprache oder Text. Beschäftigte können früh ansprechen, was sie belastet, und erfahren, welche Unterstützung es für sie gibt.",
            },
            {
              icon: "tuer",
              titel: "Ihre Angebote, leichter gefunden",
              text: "Ihre Mitarbeiterberatung, Ihren Betriebsarzt oder Angebote Ihrer Betriebskrankenkasse binden wir bei der Einführung ein. evi erklärt Beschäftigten, wofür sie da sind, schlägt im passenden Moment vor, was passt, und fragt später nach, wie es war.",
            },
            {
              icon: "schloss",
              titel: "Vertraulich für alle",
              text: "Sie erfahren nicht, wer was mit evi bespricht. Auswertungen erhalten Sie nur zusammengefasst, nie zu einzelnen Personen.",
            },
          ]}
        />
      </Abschnitt>

      <Abschnitt titelId="u4-titel" flaeche="aubergine">
        <div className="grid items-center lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 id="u4-titel" className="h2">
              Mehr aus den Angeboten machen, die Sie schon haben.
            </h2>
            <p className="lauftext mt-5 text-white/85">
              evi ist kein weiteres Angebot neben den bestehenden, sondern ein
              leichter Zugang zu ihnen. Wo es noch keine Mitarbeiterberatung
              gibt, zeigt evi die Wege über Krankenkasse und Gesundheitssystem.
              Möchten Beschäftigte mit einem Menschen sprechen, vermittelt evi
              ein Gespräch mit den evi Guides – Ihre eigene Mitarbeiterberatung
              hat dabei Vorrang.
            </p>
            <p className="lauftext mt-4 text-white">
              Und weil evi nachfragt, wie ein Angebot war, sehen Sie
              zusammengefasst, welche Angebote wirklich ankommen – und welche
              Menschen als hilfreich erleben.
            </p>
          </div>
          <AngeboteBild />
        </div>
      </Abschnitt>

      <Abschnitt id="vertraulichkeit" titelId="u5-titel" flaeche="weiss">
        <h2 id="u5-titel" className="h2">
          Was Sie sehen – und was nicht.
        </h2>
        <div className="mt-12 grid items-start gap-9 md:grid-cols-2 lg:grid-cols-[repeat(2,minmax(0,1fr))_minmax(0,360px)] lg:gap-12">
          <div>
            <h3 className="h3">Sie sehen</h3>
            <SymbolListe
              className="mt-[18px] gap-3.5"
              punkte={[
                "wie viele Beschäftigte evi insgesamt nutzen",
                "welche Angebote angenommen und als hilfreich erlebt werden",
                "welche Arten von Hilfe insgesamt gefunden wurden",
                "nur zusammengefasste Werte für größere Gruppen",
              ]}
            />
          </div>
          <div>
            <h3 className="h3">Sie sehen nie</h3>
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
          <div className="rounded-karte border border-linie bg-creme p-7 md:col-span-2 lg:col-span-1">
            <h3 className="h3">Ihr Bericht</h3>
            <p className="mt-2.5 text-[17px] leading-[1.55] text-gedaempft">
              Was in den Bericht einfließt und ab welcher Gruppengröße, legen
              wir vor dem Start gemeinsam mit Ihnen und auf Wunsch mit dem
              Betriebsrat fest.
            </p>
          </div>
        </div>
      </Abschnitt>

      <Abschnitt
        id="einfuehrung"
        titelId="u6-titel"
        flaeche="verlauf"
        wellen={{ oben: "weiss", unten: "sand" }}
      >
        <h2 id="u6-titel" className="h2">
          So führen Sie evi ein.
        </h2>
        <Schritte
          schritte={[
            {
              titel: "Kennenlernen",
              text: "Ein Gespräch von etwa 30 Minuten. Wir zeigen Ihnen evi und klären Ziele, Größe und Ihre vorhandenen Angebote.",
            },
            {
              titel: "Vorbereiten",
              text: "Wir hinterlegen Ihre Angebote, stimmen Datenschutz und Einführung mit Ihnen und auf Wunsch mit dem Betriebsrat ab.",
            },
            {
              titel: "Starten",
              text: "Sie entscheiden, ob evi zuerst einer Gruppe oder allen Beschäftigten zur Verfügung steht. Den Zeitraum legen wir gemeinsam fest.",
            },
            {
              titel: "Auswerten",
              text: "Wir schauen gemeinsam auf die Gesamtzahlen und Rückmeldungen. Dann entscheiden Sie, wie es weitergeht.",
            },
          ]}
        />
        <p className="mt-9 text-[15px] leading-normal text-gedaempft">
          Ihre Anforderungen fließen direkt in die Weiterentwicklung von evi
          ein.
        </p>
      </Abschnitt>

      <Abschnitt titelId="u7-titel" flaeche="sand">
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 id="u7-titel" className="h2">
              Gut vorbereitet für Datenschutz und Betriebsrat.
            </h2>
            <p className="lauftext mt-5">
              Binden Sie Datenschutz und Betriebsrat am besten früh ein. Wir
              beantworten ihre Fragen direkt und stimmen Datenverarbeitung und
              Auswertung vor dem Start mit Ihnen ab.
            </p>
          </div>
          <div className="karte p-6 lg:p-8">
            <h3 className="h3">Wir klären mit Ihnen</h3>
            <SymbolListe
              className="mt-6 gap-4"
              punkte={[
                "welche Daten verarbeitet werden",
                "was ausgewertet wird und was nicht",
                "wie Beschäftigte informiert werden",
              ]}
            />
            <div className="mt-7 flex flex-col items-start gap-2">
              <DatenschutzKnopf />
              <TextLink href="/vertrauen">
                Alles zu Vertrauen und Sicherheit
              </TextLink>
            </div>
          </div>
        </div>
      </Abschnitt>

      <FragenAbschnitt fragen={FRAGEN} />

      <AnfrageAbschnitt
        einstieg="unternehmen"
        titel="Lassen Sie uns sprechen."
        text="Erzählen Sie uns kurz von Ihrem Unternehmen. Wir melden uns persönlich."
      />
    </>
  );
}
