import type { ReactNode } from "react";

import { Abschnitt } from "@/components/ui/bausteine";
import { Icon } from "@/components/ui/icons";
import { seitenMetadaten } from "@/lib/seiten";

export const metadata = seitenMetadaten("/akute-hilfe");

function Nummer({
  nummer,
  zusatz,
  notruf = false,
}: {
  nummer: string;
  zusatz?: string;
  notruf?: boolean;
}) {
  return (
    <a
      href={`tel:${nummer.replace(/\D/g, "")}`}
      className={`btn flex min-h-14 w-full justify-between rounded-2xl px-[22px] font-bold ${notruf ? "btn-w text-[22px]" : "btn-o bg-white text-left text-[19px]"}`}
    >
      <span>
        {notruf ? `Notruf ${nummer}` : nummer}
        {zusatz ? ` · ${zusatz}` : null}
      </span>
      <Icon name="telefon" size={22} strich={1.8} />
    </a>
  );
}

function Dienst({
  titel,
  text,
  nummern,
  children,
}: {
  titel: string;
  text: string;
  nummern?: readonly { nummer: string; zusatz?: string }[];
  children?: ReactNode;
}) {
  return (
    <div className="karte px-5 py-6 lg:p-8">
      <h3 className="h3">{titel}</h3>
      <p className="mt-2 text-[17px] leading-[1.55] text-gedaempft">{text}</p>
      {nummern ? (
        <div className="mt-5 grid gap-2.5">
          {nummern.map((n) => (
            <Nummer key={n.nummer} {...n} />
          ))}
        </div>
      ) : null}
      {children}
    </div>
  );
}

export default function AkuteHilfeSeite() {
  return (
    <>
      <Abschnitt className="pt-12 pb-8 lg:pt-24 lg:pb-12">
        <h1 className="h1">Akute Hilfe</h1>
        <p className="vorspann mt-5 max-w-[720px]">
          evi ist kein Krisendienst. Wenn du gerade in Gefahr bist oder daran
          denkst, dir etwas anzutun, wende dich bitte sofort an einen dieser
          Dienste. Du musst das nicht allein schaffen.
        </p>
      </Abschnitt>

      <Abschnitt
        breite="max-w-[1000px]"
        className="pt-2 pb-14 lg:pt-4 lg:pb-20"
      >
        <div className="dunkel rounded-karte bg-aubergine px-5 py-6 text-white lg:p-9">
          <h2 className="h2 text-[28px] lg:text-4xl">
            Bei unmittelbarer Gefahr: Notruf 112
          </h2>
          <div className="mt-5 max-w-[420px]">
            <Nummer nummer="112" notruf />
          </div>
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Dienst
            titel="TelefonSeelsorge"
            text="Kostenlos, anonym, rund um die Uhr."
            nummern={[
              { nummer: "0800 111 0 111" },
              { nummer: "0800 111 0 222" },
              { nummer: "116 123" },
            ]}
          >
            <p className="mt-4 text-gedaempft">
              Chat und Mail:{" "}
              <a
                href="https://online.telefonseelsorge.de"
                className="link inline-flex min-h-11 items-center"
              >
                online.telefonseelsorge.de
              </a>
            </p>
          </Dienst>
          <Dienst
            titel="Ärztlicher Bereitschaftsdienst"
            text="Wenn deine Praxis geschlossen ist."
            nummern={[{ nummer: "116 117" }]}
          />
          <Dienst
            titel="Info-Telefon Depression"
            text="Stiftung Deutsche Depressionshilfe, kostenfrei. Mo, Di, Do 13–17 Uhr · Mi, Fr 8:30–12:30 Uhr."
            nummern={[{ nummer: "0800 33 44 533" }]}
          />
          <Dienst
            titel="Krisendienste in deiner Region"
            text="Sozialpsychiatrische Dienste und Krisendienste gibt es in vielen Städten, oft auch nachts. In anderen Regionen hilft dir der Sozialpsychiatrische Dienst deines Gesundheitsamts weiter."
          >
            <div className="mt-5 grid gap-2.5 text-[15px] font-semibold">
              <span>Berliner Krisendienst, rund um die Uhr</span>
              <Nummer nummer="030 390 63 00" />
              <span className="mt-1.5">
                Krisendienste Bayern, rund um die Uhr
              </span>
              <Nummer nummer="0800 655 3000" />
            </div>
          </Dienst>
        </div>
      </Abschnitt>

      <Abschnitt
        titelId="weitere-titel"
        flaeche="sand"
        breite="max-w-[1000px]"
        className="py-16 lg:py-24"
      >
        <h2 id="weitere-titel" className="h2">
          Weitere Hilfe für besondere Situationen
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <Dienst
            titel="Muslimisches SeelsorgeTelefon (MuTeS)"
            text="Rund um die Uhr, anonym."
            nummern={[{ nummer: "030 443 509 821" }]}
          />
          <Dienst
            titel="Hilfetelefon Gewalt gegen Frauen"
            text="Rund um die Uhr, kostenlos, in vielen Sprachen. Auch für Angehörige."
            nummern={[{ nummer: "116 016" }]}
          />
          <Dienst
            titel="Hilfetelefon Gewalt an Männern"
            text="Auch per Chat und E-Mail."
            nummern={[{ nummer: "0800 123 99 00" }]}
          />
          <Dienst
            titel="Hilfe-Telefon Sexueller Missbrauch"
            text="Mo, Mi, Fr 9–14 Uhr · Di, Do 15–20 Uhr. Kostenfrei und anonym."
            nummern={[{ nummer: "0800 22 55 530" }]}
          />
          <Dienst
            titel="Opfer-Telefon des WEISSEN RINGS"
            text="Für Menschen, die Opfer einer Straftat geworden sind. Täglich 7–22 Uhr."
            nummern={[{ nummer: "116 006" }]}
          />
          <Dienst
            titel="Hilfetelefon Schwangere in Not"
            text="Anonym und mehrsprachig."
            nummern={[{ nummer: "0800 40 40 020" }]}
          />
          <Dienst
            titel="SeeleFon für Angehörige"
            text="Für Angehörige psychisch erkrankter Menschen."
            nummern={[{ nummer: "0228 71002424" }]}
          />
          <Dienst
            titel="Für junge Menschen und Eltern"
            text="Nummer gegen Kummer (Mo–Sa 14–20 Uhr) und Elterntelefon. Für junge Menschen unter 25 gibt es außerdem den Chat von krisenchat.de."
            nummern={[
              { nummer: "116 111", zusatz: "Kinder und Jugendliche" },
              { nummer: "0800 111 0 550", zusatz: "Eltern" },
            ]}
          />
        </div>
      </Abschnitt>

      <Abschnitt
        breite="max-w-[1000px]"
        className="pt-14 pb-[72px] lg:pt-[72px] lg:pb-24"
      >
        <h2 className="h2 text-[28px] lg:text-4xl">
          Du machst dir Sorgen um jemand anderen?
        </h2>
        <p className="mt-3 text-[17px] leading-[1.55] lg:text-lg">
          Auch dann kannst du diese Nummern anrufen. Bei akuter Gefahr wähle
          112.
        </p>
      </Abschnitt>
    </>
  );
}
