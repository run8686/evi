import {
  Abschnitt,
  BildKopf,
  KnopfLink,
  Merkmale,
  TextLink,
} from "@/components/ui/bausteine";
import { COMPANY, SUPPORT_EMAIL } from "@/lib/constants";
import { seitenMetadaten } from "@/lib/seiten";

export const metadata = seitenMetadaten("/ueber-uns");

const TEAM = [
  {
    initialen: "AM",
    name: "Arun Meyappan",
    rolle: "Co-Founder · Produkt, Produktstrategie und Technologie",
  },
  {
    initialen: "TD",
    name: "Tung Dao",
    rolle: "Co-Founder · Business Development, Partnerschaften und Finanzierung",
  },
  {
    initialen: "YA",
    name: "Youssef Ayad",
    rolle: "Co-Founder · Marketing und Growth",
  },
];

export default function UeberUnsSeite() {
  return (
    <>
      <BildKopf bild="dunkel" danach="weiss">
        <span className="dachzeile text-white/85">Über evi</span>
        <h1 id="seite-titel" className="h1 mt-4 max-w-[900px]">
          Warum wir evi bauen.
        </h1>
        <p className="vorspann mt-5 max-w-[680px]">
          Zwischen dem Moment, in dem Menschen merken, dass sie Unterstützung
          brauchen, und dem Moment, in dem sie sie bekommen, liegen oft Wochen
          oder Monate. Wir bauen evi, damit Menschen in dieser Zeit Halt finden
          und den nächsten Schritt leichter gehen. KI kann Menschen nicht
          ersetzen. Aber sie kann helfen, dass mehr Menschen früher bei ihnen
          ankommen.
        </p>
      </BildKopf>

      <Abschnitt id="team" titelId="team-titel" flaeche="weiss">
        <h2 id="team-titel" className="h2">
          Das Team
        </h2>
        <ul className="mt-10 grid gap-3 lg:grid-cols-3 lg:gap-5">
          {TEAM.map(({ initialen, name, rolle }) => (
            <li
              key={name}
              className="flex items-start gap-4 rounded-karte border border-[#2A005126] px-6 py-7"
            >
              <span
                aria-hidden="true"
                className="inline-flex size-14 flex-none items-center justify-center rounded-full bg-lavendel font-titel text-[19px] font-bold text-aubergine"
              >
                {initialen}
              </span>
              <div className="min-w-0">
                <h3 className="h3">{name}</h3>
                <p className="mt-1.5 text-[15px] leading-normal text-gedaempft">
                  {rolle}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Abschnitt>

      <Abschnitt titelId="fach-titel" flaeche="sand" breite="max-w-[880px]">
        <h2 id="fach-titel" className="h2">
          Fachliche Beratung
        </h2>
        <p className="lauftext mt-4">
          Wir entwickeln evi im Austausch mit einer Psychologin und zwei
          Psychotherapeut:innen. Sie beraten uns dazu, wie evi Gespräche führt,
          wo seine Grenzen liegen und wann evi auf Menschen verweist.
        </p>
      </Abschnitt>

      <Abschnitt
        titelId="arbeit-titel"
        flaeche="verlauf"
        wellen={{ oben: "sand" }}
      >
        <h2 id="arbeit-titel" className="h2">
          Wie wir arbeiten
        </h2>
        <Merkmale
          punkte={[
            {
              icon: "personen",
              titel: "Menschen zuerst",
              text: "evi führt zu menschlicher Hilfe und will sie nicht ersetzen.",
            },
            {
              icon: "sprechblaseFrage",
              titel: "Fachlich beraten",
              text: "Psychotherapeut:innen beraten uns bei Gesprächsführung und Grenzen.",
            },
            {
              icon: "weg",
              titel: "Gemeinsam mit Partnern",
              text: "Wir entwickeln evi gemeinsam mit den Organisationen, die evi einsetzen, und werten offen aus.",
            },
          ]}
        />
      </Abschnitt>

      <Abschnitt
        titelId="kontakt-titel"
        flaeche="aubergine"
        breite="max-w-[820px]"
      >
        <h2 id="kontakt-titel" className="h2 lg:text-center">
          Sprechen Sie mit uns.
        </h2>
        <p className="lauftext mt-4 max-w-[620px] text-white/85 lg:mx-auto lg:text-center">
          Sie möchten mit uns sprechen – als Unternehmen, Partner, Fachperson
          oder Investor? Schreiben Sie uns.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-x-7 gap-y-4 md:flex-row">
          <KnopfLink href="/kontakt" art="w">
            Frühen Zugang sichern
          </KnopfLink>
          <TextLink
            href={`mailto:${SUPPORT_EMAIL}`}
            pfeil={false}
            className="text-white"
          >
            {SUPPORT_EMAIL}
          </TextLink>
        </div>
        <p className="mt-7 text-[15px] leading-normal text-white/70 lg:text-center">
          {COMPANY.legalName} · {COMPANY.street} · {COMPANY.city}
        </p>
      </Abschnitt>
    </>
  );
}
