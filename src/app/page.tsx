import Image from "next/image";
import Link from "next/link";

import { FuerWen } from "@/components/start/fuer-wen";
import { Grundsaetze, Saeulen } from "@/components/start/kacheln";
import { Situationen } from "@/components/start/situationen";
import {
  Abschnitt,
  FragenAbschnitt,
  KnopfLink,
  TextLink,
  type Frage,
} from "@/components/ui/bausteine";
import { COMPANY, SUPPORT_EMAIL } from "@/lib/constants";
import { KANONISCH, seitenMetadaten } from "@/lib/seiten";

export const metadata = seitenMetadaten("/");

const ORGANISATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "evi",
  legalName: COMPANY.legalName,
  url: KANONISCH,
  logo: `${KANONISCH}/bilder/evi-logo.png`,
  email: SUPPORT_EMAIL,
  address: {
    "@type": "PostalAddress",
    streetAddress: COMPANY.street,
    postalCode: COMPANY.postalCode,
    addressLocality: COMPANY.locality,
    addressCountry: "DE",
  },
};

const FRAGEN: readonly Frage[] = [
  {
    id: "faq-zugang",
    offen: true,
    frage: "Was ist evi – und kann ich es schon nutzen?",
    antwort: (
      <>
        evi ist ein KI-Begleiter für mentale Gesundheit. Du bekommst evi über
        deinen Arbeitgeber oder eine Partnerorganisation. Gerade führen wir evi
        mit ersten Organisationen ein. Wenn du dir evi bei deinem Arbeitgeber
        wünschst, schick ihm gern diesen Link:{" "}
        <span className="whitespace-nowrap">evi-health.eu/unternehmen</span>
      </>
    ),
  },
  {
    frage: "Ersetzt evi eine Therapie?",
    antwort:
      "Nein. evi stellt keine Diagnosen, behandelt nicht und ist kein Krisendienst. evi kann dir helfen, Gedanken zu sortieren und den passenden nächsten Schritt zu finden – auch in der Zeit vor, zwischen oder nach einer Therapie.",
  },
  {
    frage: "Erfährt mein Arbeitgeber, worüber ich mit evi spreche?",
    antwort:
      "Nein. Weder dein Arbeitgeber noch eine andere Organisation, über die du evi nutzt, erfährt, worüber du sprichst. Organisationen erhalten keine Angaben zu einzelnen Personen.",
  },
  {
    frage: "Kann ich über evi auch mit einem Menschen sprechen?",
    antwort:
      "Ja. Wenn du lieber mit einem Menschen sprichst, vermittelt dir evi ein Gespräch mit den evi Guides – geschulten Menschen unserer Partner. Gibt es bei deinem Arbeitgeber eine eigene Beratung, zeigt dir evi zuerst diese. Diese Gespräche sind keine Therapie und kein Notdienst.",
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
    frage: "Was unterscheidet evi von einem Chatbot wie ChatGPT?",
    antwort:
      "Allzweck-Chatbots sind für viele Aufgaben gemacht. evi ist nur für eine gebaut: dir zu helfen, Belastendes zu sortieren und weiterzukommen. Dafür fragt evi nach, hält Grenzen ein, die wir mit Fachleuten erarbeiten, und zeigt dir Wege zu Menschen, die weiterhelfen.",
  },
];

function Einstieg() {
  return (
    <section
      aria-label="Einstieg"
      className="dunkel schein relative isolate flex min-h-[clamp(680px,calc(100svh-66px),780px)] flex-col justify-end overflow-hidden bg-aubergine px-5 pt-14 pb-9 text-white md:px-10 lg:min-h-[clamp(620px,calc(100svh-81px),860px)] lg:px-[60px] lg:pb-14"
    >
      {/* Auf dem Handy höher angesetzt, damit die Eule über dem Titel bleibt. */}
      <div className="absolute inset-0 -top-[17%] -z-20 md:top-0">
        <Image
          src="/bilder/hero-vorhang.webp"
          alt=""
          fill
          preload
          sizes="(width >= 48rem) 100vw, 480vw"
          className="object-cover object-[51%_40%] md:object-[center_40%]"
        />
      </div>
      <div className="mx-auto w-full max-w-[880px] md:text-center">
        <h1 className="h1">Bevor es zu spät ist.</h1>
        <p className="vorspann mx-auto mt-4 max-w-[860px] text-balance">
          Deine Anlaufstelle für mentale Belastungen. Entwickelt mit
          Psychotherapeut:innen. Du schreibst oder sprichst. evi ist da für dich
          und zeigt dir bei Bedarf den nächsten Schritt.
        </p>
        <div className="mt-7 flex flex-col items-center justify-center gap-x-7 gap-y-3 md:flex-row">
          <KnopfLink href="#situationen" art="w">
            evi kennenlernen
          </KnopfLink>
          <TextLink href="#organisationen" className="text-white">
            Für Unternehmen und Partner
          </TextLink>
        </div>
      </div>
    </section>
  );
}

function Zugang() {
  return (
    <section
      aria-label="Zugang zu evi"
      className="border-b border-linie bg-white px-5 py-6 md:px-10 lg:px-[60px] lg:py-5"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-x-7 gap-y-2 xl:flex-row xl:items-center xl:justify-between">
        <p className="leading-normal">
          evi kommt über Arbeitgeber, Hochschulen und Partnerorganisationen zu
          den Menschen. Gerade führen wir evi mit ersten Organisationen ein.
        </p>
        <div className="flex flex-none flex-col gap-x-6 md:flex-row">
          <TextLink href="/unternehmen" className="text-[15px]">
            Für Unternehmen
          </TextLink>
          <TextLink href="/partner" className="text-[15px]">
            Für Partner
          </TextLink>
          <TextLink href="#faq-zugang" className="text-[15px]">
            Wie komme ich an evi?
          </TextLink>
        </div>
      </div>
    </section>
  );
}

const ORGANISATIONEN = [
  {
    titel: "Für Unternehmen",
    text: "Ihre Beschäftigten bekommen einen vertraulichen Ort, um früh zu sortieren, was sie belastet. Und finden leichter zu den Angeboten, die Sie schon haben.",
    href: "/unternehmen",
    knopf: "evi für Unternehmen",
  },
  {
    titel: "Für Partner",
    text: "Mitarbeiterberatungen, Krankenkassen, Versicherungen und Gesundheitsanbieter: Gestalten Sie evi mit und erweitern Sie Ihr Angebot um digitale Begleitung.",
    href: "/partner",
    knopf: "Entwicklungspartnerschaften",
  },
];

export default function StartSeite() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANISATION) }}
      />
      <Einstieg />
      <Zugang />
      <Situationen />

      <Abschnitt id="prinzipien" titelId="zweck-titel">
        <span className="dachzeile lg:text-center">So ist evi aufgebaut</span>
        <h2
          id="zweck-titel"
          className="h2 mt-3 lg:mx-auto lg:max-w-[860px] lg:text-center"
        >
          Gebaut für einen Zweck: deine erste Anlaufstelle, wenn dich etwas
          belastet.
        </h2>
        <p className="lauftext mt-4 max-w-[640px] lg:mx-auto lg:text-center">
          evi besteht aus zwei Teilen, die zusammenarbeiten: dem Gespräch und
          dem Weg zur passenden Hilfe.
        </p>
        <Saeulen />
        <p className="mt-6 rounded-2xl border border-linie bg-white px-[22px] py-[18px] leading-[1.55]">
          <strong>Für Organisationen:</strong> Weil evi nachfragt, sehen Sie
          zusammengefasst, welche Angebote angenommen und als hilfreich erlebt
          werden.{" "}
          <Link href="/unternehmen" className="link">
            evi für Unternehmen
          </Link>{" "}
          ·{" "}
          <Link href="/partner" className="link">
            für Partner
          </Link>
        </p>
        <Grundsaetze />
      </Abschnitt>

      <FuerWen />

      <Abschnitt id="organisationen" titelId="org-titel">
        <span className="dachzeile">Für Organisationen</span>
        <h2 id="org-titel" className="h2 mt-3">
          evi kommt über Organisationen zu den Menschen.
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {ORGANISATIONEN.map(({ titel, text, href, knopf }) => (
            <div
              key={href}
              className="karte flex flex-col px-5 py-7 min-[380px]:px-6 lg:p-10"
            >
              <h3 className="h3">{titel}</h3>
              <p className="lauftext mt-3">{text}</p>
              <div className="mt-auto pt-7">
                <KnopfLink href={href} art="o">
                  {knopf}
                </KnopfLink>
              </div>
            </div>
          ))}
        </div>
      </Abschnitt>

      <FragenAbschnitt fragen={FRAGEN} />

      <Abschnitt
        titelId="abschluss-titel"
        flaeche="aubergine"
        breite="max-w-[820px]"
        bild="/bilder/hintergrund-warm.jpg"
        className="py-[72px] lg:py-28"
      >
        <h2 id="abschluss-titel" className="h2 lg:text-center">
          Sie möchten evi in Ihre Organisation bringen?
        </h2>
        <p className="lauftext mt-4 text-white/85 lg:text-center">
          Erzählen Sie uns, was Sie vorhaben. Wir melden uns persönlich.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-x-7 gap-y-4 md:flex-row md:flex-wrap lg:justify-center">
          <KnopfLink href="/kontakt" art="w">
            Gespräch vereinbaren
          </KnopfLink>
          <TextLink
            href={`mailto:${SUPPORT_EMAIL}`}
            pfeil={false}
            className="text-white"
          >
            Oder schreiben Sie an {SUPPORT_EMAIL}
          </TextLink>
        </div>
      </Abschnitt>
    </>
  );
}
