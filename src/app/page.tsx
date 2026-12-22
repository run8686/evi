import Image from "next/image";
import Link from "next/link";

import { FuerWen } from "@/components/start/fuer-wen";
import { Grundsaetze, Saeulen } from "@/components/start/kacheln";
import { Situationen } from "@/components/start/situationen";
import { Sterne } from "@/components/start/sterne";
import { WeiterPfeil } from "@/components/start/weiter-pfeil";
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

/** Liegt unter der Kopfzeile, die ganz oben auf der Seite durchsichtig ist. */
function Einstieg() {
  return (
    <section
      aria-label="Einstieg"
      className="dunkel schein relative isolate flex -mt-[65px] min-h-[clamp(745px,100svh,845px)] flex-col overflow-hidden bg-[#2b2268] px-5 pt-[140px] text-white md:px-10 lg:-mt-[81px] lg:min-h-[clamp(700px,100svh,940px)] lg:px-[60px] lg:pt-[clamp(150px,23svh,230px)]"
    >
      {/*
       * Der Text steht im Himmel. Auf dem Handy füllt das Bild nur den unteren
       * Teil und läuft nach oben in die Himmelsfarbe aus, sonst bliebe von den
       * Wellen nur ein schmaler Ausschnitt.
       */}
      <div className="absolute inset-x-0 bottom-0 -z-20 h-[68%] max-md:[mask-image:linear-gradient(180deg,transparent,#000_30%)] md:h-full">
        <Image
          src="/bilder/hero-wellen.webp"
          alt=""
          fill
          preload
          // Schon klein (290 KB): Erneutes Komprimieren würde es nur unschärfer machen.
          unoptimized
          className="object-cover object-bottom"
        />
      </div>
      <Sterne />
      {/* Weicher Übergang in den hellen Abschnitt darunter. */}
      <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-[linear-gradient(180deg,transparent,var(--color-creme))]" />
      <div className="mx-auto w-full max-w-[1160px] md:text-center">
        <h1 className="h1">Da ist mehr, als du gerade siehst.</h1>
        <p className="vorspann mx-auto mt-4 max-w-[860px]">
          <span className="block text-balance">
            Auch wenn es sich heute nicht so anfühlt.
          </span>{" "}
          <span className="block text-balance">
            Du musst den Weg nicht mehr allein finden.
          </span>
        </p>
        <div className="mt-7 flex justify-center">
          <KnopfLink href="/kontakt#anfrage" art="w">
            Frühen Zugang sichern
          </KnopfLink>
        </div>
      </div>
      <WeiterPfeil ziel="kennenlernen" />
    </section>
  );
}

function Leitsatz() {
  return (
    <section
      id="kennenlernen"
      aria-label="Was evi ist"
      className="bg-creme px-5 py-20 md:px-10 lg:px-[60px] lg:py-32"
    >
      <p className="mx-auto max-w-[900px] text-center font-titel text-[26px] leading-[1.35] font-medium tracking-[-.02em] md:text-[34px] lg:text-[40px]">
        <span className="evi-farben block text-balance">
          Deine Anlaufstelle für mentale Belastungen.
        </span>{" "}
        <span className="block text-balance">
          Entwickelt mit Psychotherapeut:innen.
        </span>{" "}
        <span className="block text-balance">
          Für dich jederzeit verfügbar.
        </span>
      </p>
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
      <Leitsatz />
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
        bild="/bilder/hintergrund-warm.webp"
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
            Frühen Zugang sichern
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
