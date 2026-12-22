import Link from "next/link";
import type { ReactNode } from "react";

import { Abschnitt, BildKopf } from "@/components/ui/bausteine";
import { COMPANY, SUPPORT_EMAIL } from "@/lib/constants";
import { seitenMetadaten } from "@/lib/seiten";

export const metadata = seitenMetadaten("/datenschutz");

/**
 * Vorläufige Fassung, noch nicht anwaltlich geprüft. Jede Angabe beschreibt,
 * was der Code tatsächlich tut. Ändert sich die Verarbeitung (Formular, Mails,
 * Hosting, Datenbank), muss sich dieser Text mit ändern.
 */
const STAND = "22. Dezember 2026";

function Mail() {
  return (
    <a href={`mailto:${SUPPORT_EMAIL}`} className="link">
      {SUPPORT_EMAIL}
    </a>
  );
}

const KAPITEL: readonly { titel: string; inhalt: ReactNode }[] = [
  {
    titel: "Verantwortliche Stelle",
    inhalt: (
      <>
        <p>Verantwortlich für die Datenverarbeitung auf dieser Website ist:</p>
        <p>
          {COMPANY.legalName}
          <br />
          {COMPANY.street}
          <br />
          {COMPANY.city}
          <br />
          vertreten durch die Geschäftsführer{" "}
          {COMPANY.geschaeftsfuehrer.join(" und ")}
          <br />
          E-Mail: <Mail />
        </p>
        <p>
          Bei allen Fragen zum Datenschutz erreichst du uns unter dieser
          Adresse.
        </p>
      </>
    ),
  },
  {
    titel: "Daten beim Besuch dieser Website",
    inhalt: (
      <>
        <p>
          Wenn du diese Website aufrufst, übermittelt dein Browser technisch
          notwendige Daten: IP-Adresse, Zeitpunkt, aufgerufene Seite, zuvor
          besuchte Seite, Browser und Betriebssystem. Wir brauchen sie, um die
          Website auszuliefern und vor Angriffen zu schützen.
        </p>
        <p>
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes
          Interesse ist der sichere und stabile Betrieb der Website.
        </p>
        <p>
          Wir setzen keine Cookies und nutzen keine Analyse- oder
          Werbedienste. Schriften und Bilder liegen bei uns und werden nicht
          von fremden Servern geladen.
        </p>
      </>
    ),
  },
  {
    titel: "Anfrageformular „Frühen Zugang sichern“",
    inhalt: (
      <>
        <p>
          Wenn du uns über das Formular schreibst, verarbeiten wir deine
          Angaben: Organisation, Name, E-Mail-Adresse, Funktion und dein
          Interesse, je nach Anliegen auch Art und Größe der Organisation und
          Angaben zur Betriebskrankenkasse. Telefonnummer und Nachricht sind
          freiwillig. Dazu speichern wir den Zeitpunkt und die Seite, von der
          die Anfrage kam. Ohne die Pflichtangaben können wir deine Anfrage
          nicht bearbeiten.
        </p>
        <p>
          Wir nutzen die Angaben nur, um deine Anfrage zu beantworten und ein
          Gespräch zu vereinbaren. Du bekommst eine Bestätigung per E-Mail,
          unser Team eine Benachrichtigung. Bitte schreib uns im Formular
          nichts über deine Gesundheit oder die Gesundheit anderer.
        </p>
        <p>
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, wenn es um einen
          Vertrag mit dir selbst geht. Schreibst du für eine Organisation, ist
          es Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse ist, die
          Anfrage zu beantworten.
        </p>
        <p>
          Zum Schutz vor Spam prüfen wir, wie schnell das Formular ausgefüllt
          wurde und wie viele Anfragen von einer IP-Adresse kommen. Die
          IP-Adresse liegt dafür nur vorübergehend im Arbeitsspeicher. Mit
          deiner Anfrage speichern wir sie nicht. Rechtsgrundlage ist Art. 6
          Abs. 1 lit. f DSGVO.
        </p>
        <p>
          Schreibst du uns direkt eine E-Mail, verarbeiten wir deine Adresse
          und den Inhalt auf denselben Grundlagen.
        </p>
      </>
    ),
  },
  {
    titel: "Warteliste",
    inhalt: (
      <>
        <p>
          Neue Anmeldungen zur Warteliste nehmen wir nicht mehr an. Hast du
          dich früher eingetragen, speichern wir deine E-Mail-Adresse, den
          Zeitpunkt und den Stand deiner Anmeldung, die Sprache der Seite und,
          soweit vorhanden, deinen Vornamen und Angaben dazu, wie du auf uns
          aufmerksam geworden bist.
        </p>
        <p>
          Wir nutzen die Daten, um dich einzuladen, sobald ein Platz frei ist.
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO. Hast du zusätzlich
          Neuigkeiten bestellt, ist es deine Einwilligung nach Art. 6 Abs. 1
          lit. a DSGVO.
        </p>
        <p>
          Du kannst dich jederzeit über den Link in unseren E-Mails abmelden
          oder uns an <Mail /> schreiben. Dann löschen wir deinen Eintrag.
        </p>
      </>
    ),
  },
  {
    titel: "Daten bei der Nutzung der evi-App",
    inhalt: (
      <>
        <p>
          Diese Erklärung gilt nur für die Website. Gespräche mit evi finden
          hier nicht statt, die Beispiele auf der Website sind erfunden.
        </p>
        <p>
          Für die evi-App gelten eigene Datenschutzhinweise. Du bekommst sie,
          bevor du die App nutzt. Unsere Grundsätze findest du unter{" "}
          <Link href="/vertrauen" className="link">
            Vertrauen und Sicherheit
          </Link>
          .
        </p>
      </>
    ),
  },
  {
    titel: "Empfänger und Verarbeitung in der EU",
    inhalt: (
      <>
        <p>
          Wir verkaufen keine Daten. Zugriff haben bei uns nur Personen, die
          ihn für ihre Aufgabe brauchen. Für den Betrieb nutzen wir diese
          Dienstleister:
        </p>
        <ul className="list-disc space-y-3 pl-[22px]">
          <li>
            <strong className="text-tinte">Vercel</strong> (Vercel Inc., 440 N
            Barranca Ave #4133, Covina, CA 91723, USA) stellt die Website
            bereit. Formulare verarbeiten wir dort in Frankfurt am Main.
            Aufrufe der Website können auch über Server außerhalb der EU
            laufen.
          </li>
          <li>
            <strong className="text-tinte">Supabase</strong> (Supabase Pte.
            Ltd., Singapur) betreibt die Datenbank für Anfragen und Warteliste.
            Sie liegt in Frankfurt am Main.
          </li>
          <li>
            <strong className="text-tinte">Resend</strong> (Plus Five Five,
            Inc., 2261 Market Street #5039, San Francisco, CA 94114, USA)
            verschickt unsere automatischen E-Mails. Der Versand läuft über
            Irland. Empfängeradresse und Inhalt können auch in den USA
            verarbeitet werden.
          </li>
          <li>
            <strong className="text-tinte">IONOS</strong> (IONOS SE,
            Elgendorfer Straße 57, 56410 Montabaur) betreibt unser
            E-Mail-Postfach.
          </li>
        </ul>
        <p>
          Vercel und Resend sind nach eigenen Angaben unter dem EU-US Data
          Privacy Framework zertifiziert. Darauf stützen wir Übermittlungen in
          die USA (Art. 45 DSGVO). Soweit Supabase von außerhalb der EU auf
          Daten zugreifen kann, etwa bei Wartung oder Support, gelten die
          Standardvertragsklauseln der EU-Kommission (Art. 46 Abs. 2 lit. c
          DSGVO).
        </p>
      </>
    ),
  },
  {
    titel: "Speicherdauer",
    inhalt: (
      <>
        <ul className="list-disc space-y-3 pl-[22px]">
          <li>
            <strong className="text-tinte">Anfragen:</strong> Entsteht daraus
            keine Zusammenarbeit, löschen wir sie spätestens nach 12 Monaten.
          </li>
          <li>
            <strong className="text-tinte">Warteliste, nicht bestätigt:</strong>{" "}
            Wir löschen die Anmeldung automatisch nach 30 Tagen.
          </li>
          <li>
            <strong className="text-tinte">Warteliste, bestätigt:</strong> Wir
            speichern die Anmeldung, bis du dich abmeldest oder die Testphase
            abgeschlossen ist.
          </li>
          <li>
            <strong className="text-tinte">Technische Protokolle:</strong>{" "}
            Unsere Dienstleister löschen sie nach ihren eigenen Fristen.
          </li>
        </ul>
        <p>
          Müssen wir Daten gesetzlich länger aufbewahren, zum Beispiel
          Geschäftsbriefe, löschen wir sie nach Ablauf dieser Fristen.
        </p>
      </>
    ),
  },
  {
    titel: "Deine Rechte",
    inhalt: (
      <>
        <p>
          Du hast das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art.
          16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18) und
          Datenübertragbarkeit (Art. 20). Eine Einwilligung kannst du jederzeit
          für die Zukunft widerrufen (Art. 7 Abs. 3). Eine formlose E-Mail an{" "}
          <Mail /> genügt.
        </p>
        <p className="rounded-xl bg-sand px-5 py-4">
          <strong className="text-tinte">Widerspruchsrecht:</strong> Verarbeiten
          wir deine Daten auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO, kannst
          du aus Gründen, die sich aus deiner besonderen Situation ergeben,
          jederzeit widersprechen (Art. 21 DSGVO). Der Nutzung für
          Direktwerbung kannst du jederzeit ohne Angabe von Gründen
          widersprechen.
        </p>
        <p>
          Automatisierte Entscheidungen im Sinne von Art. 22 DSGVO treffen wir
          auf dieser Website nicht.
        </p>
      </>
    ),
  },
  {
    titel: "Beschwerde bei einer Aufsichtsbehörde",
    inhalt: (
      <>
        <p>
          Du kannst dich bei einer Datenschutz-Aufsichtsbehörde beschweren
          (Art. 77 DSGVO). Für uns zuständig ist:
        </p>
        <p>
          Berliner Beauftragte für Datenschutz und Informationsfreiheit
          <br />
          Alt-Moabit 59–61
          <br />
          10555 Berlin
          <br />
          E-Mail:{" "}
          <a href="mailto:mailbox@datenschutz-berlin.de" className="link">
            mailbox@datenschutz-berlin.de
          </a>
        </p>
        <p>Stand dieser Erklärung: {STAND}</p>
      </>
    ),
  },
];

export default function DatenschutzSeite() {
  return (
    <>
      <BildKopf bild="dunkel" className="py-14 lg:py-24">
        <h1 id="seite-titel" className="h1">
          Datenschutz
        </h1>
      </BildKopf>
      <Abschnitt breite="max-w-[760px]" className="pt-10 lg:pt-16">
        <nav aria-labelledby="inhalt-titel" className="karte px-7 py-6">
          <h2 id="inhalt-titel" className="h3">
            Inhalt
          </h2>
          <ol className="mt-3 list-decimal pl-[22px] text-aubergine">
            {KAPITEL.map(({ titel }, i) => (
              <li key={titel}>
                <a
                  href={`#ds-${i}`}
                  className="inline-flex min-h-11 items-center underline"
                >
                  {titel}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        {KAPITEL.map(({ titel, inhalt }, i) => (
          <section key={titel} id={`ds-${i}`} className="pt-10">
            <h2 className="h2 text-2xl lg:text-[28px]">
              {i + 1}. {titel}
            </h2>
            <div className="lauftext mt-4 space-y-4">{inhalt}</div>
          </section>
        ))}
      </Abschnitt>
    </>
  );
}
