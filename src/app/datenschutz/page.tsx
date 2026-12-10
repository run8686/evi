import type { Metadata } from "next";

import { PageShell, Prose } from "@/components/layout/page-shell";
import { COMPANY, SUPPORT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Datenschutz",
  description:
    "Welche Daten diese Seite verarbeitet, wofür und auf welcher Grundlage.",
  robots: { index: false, follow: true },
};

/**
 * Datenschutzerklärung, written against the current implementation — every
 * claim here is checkable in the source (waitlist flow, PostHog config,
 * evi-chat route). If the code changes what is processed, this page changes
 * with it. Not a substitute for legal review before the app itself launches.
 */
export default function DatenschutzPage() {
  return (
    <PageShell
      title="Datenschutz"
      intro="evi entsteht in einem sensiblen Bereich. Deshalb hier zuerst konkret, was diese Seite tatsächlich verarbeitet."
    >
      <Prose heading="Verantwortlich">
        <p>
          <strong>{COMPANY.legalName}</strong>
          <br />
          {COMPANY.street}, {COMPANY.city}
          <br />
          vertreten durch Youssef Ayad, Tung Dao und Arun Meyappan
          <br />
          E-Mail: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
        </p>
        <p>
          Bei Fragen zum Datenschutz erreichst du uns unter der oben genannten Adresse.
        </p>
      </Prose>

      <Prose heading="Hosting">
        <p>
          Diese Seite läuft bei <strong>Vercel</strong> (Vercel Inc., 440 N
          Barranca Avenue #4133, Covina, CA 91723, USA). Beim Aufruf verarbeitet
          Vercel technisch notwendige Daten, die dein Browser übermittelt —
          IP-Adresse, Zeitpunkt, aufgerufene Adresse, Referrer, Browser und
          Betriebssystem —, um die Seite auszuliefern und vor Angriffen zu
          schützen. Die Serverfunktionen dieser Fassung sind für Frankfurt
          (fra1) konfiguriert. Die weltweite Auslieferung und weitere
          Verarbeitung durch Vercel sind damit nicht auf die EU begrenzt.
        </p>
        <p>
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse
          an einem sicheren, stabilen Betrieb). Mit Vercel besteht ein
          Auftragsverarbeitungsvertrag. Vercel ist unter dem EU-US Data Privacy
          Framework zertifiziert (Art. 45 DSGVO); ergänzend gelten
          Standardvertragsklauseln.
        </p>
      </Prose>

      <Prose heading="Warteliste">
        <p>
          Wenn du dich für eine spätere Testeinladung einträgst, speichern wir:{" "}
          <strong>deine E-Mail-Adresse</strong>, optional{" "}
          <strong>deinen Vornamen</strong>, den{" "}
          <strong>Zeitpunkt der Anmeldung</strong>, die{" "}
          <strong>Sprache der Seite</strong>, deine Auswahl bei
          <strong> Wie hast du von evi erfahren?</strong> (auch Keine Angabe ist möglich) sowie{" "}
          <strong>Herkunftsinformationen</strong> (UTM-Parameter und verweisende
          Seite), damit wir wissen, über welchen Kanal du zu uns gefunden hast.
        </p>
        <p>
          Das Wartelistenformular fragt <strong>nicht</strong> nach Diagnosen,
          Symptomen, Medikamenten, Therapieerfahrungen oder deinem Befinden.
          Bitte gib solche Angaben auch nicht im Produktfragen-Chat ein.
        </p>
        <p>
          Die Daten nutzen wir, um dich einzuladen, sobald ein
          Testplatz verfügbar ist. Der optionale Haken für Neuigkeiten
          ist davon getrennt, nie vorausgewählt und jederzeit widerrufbar.
        </p>
      </Prose>

      <Prose heading="Bestätigung deiner Anmeldung">
        <p>
          Nach dem Absenden des Formulars stehst du noch nicht auf der Liste.
          Wir schicken dir zuerst eine E-Mail mit einem Bestätigungslink
          zur geöffneten Bestätigungsseite. Erst wenn du dort die Anmeldung
          bestätigst, gilt sie als bestätigt. Der bloße Aufruf des Links
          bestätigt noch nichts.
        </p>
        <p>
          Für den Versand nutzen wir <strong>Resend</strong> (Plus Five Five,
          Inc., 2261 Market Street #5039, San Francisco, CA 94114, USA) als
          Auftragsverarbeiter. Dabei werden deine E-Mail-Adresse und der
          Inhalt dieser Nachricht in die <strong>USA</strong> übermittelt. Zu
          jeder Anmeldung speichern wir außerdem den Zeitpunkt, zu dem die
          Bestätigungsmail angefordert und vom Versanddienst angenommen wurde, und den Zeitpunkt
          deiner Bestätigung. Die Annahme durch den Versanddienst belegt nicht,
          dass die E-Mail in deinem Postfach angekommen ist.
        </p>
        <p>
          Die Übermittlung in die USA stützt sich auf Standardvertragsklauseln
          der EU-Kommission (Art. 46 Abs. 2 lit. c DSGVO), die Teil unseres
          Auftragsverarbeitungsvertrags mit Resend sind.
        </p>
        <p>
          Der Bestätigungslink enthält ein Zufallstoken. In unserer Datenbank
          liegt davon nur eine Prüfsumme, nicht das Token selbst. Der Link gilt{" "}
          <strong>sieben Tage</strong>.
        </p>
        <p>
          Unsere E-Mails enthalten oben unser Logo. Dieses Bild wird beim Öffnen
          von unserem Server nachgeladen; dabei werden{" "}
          <strong>Zeitpunkt und IP-Adresse</strong> deines Mailprogramms
          sichtbar. Die Anwendung ordnet diesen Abruf
          keiner Anmeldung zu. Die Bild-Adresse ist für alle Empfänger
          dieselbe. Die Vorlagen enthalten keinen Zählpixel. Für Protokolle
          des Versanddienstes gelten dessen Einstellungen und Fristen. Je nach Einstellung
          lädt dein Mailprogramm Bilder automatisch, über einen Bild-Proxy oder
          erst nach deiner Freigabe.
        </p>
      </Prose>

      <Prose heading="Wie lange wir speichern">
        <p>
          Anmeldungen, die <strong>nicht bestätigt</strong> werden, löschen wir
          durch einen geplanten Löschauftrag nach <strong>30 Tagen</strong>
          aus der Wartelisten-Datenbank. Für Protokolle bei Dienstleistern und
          Sicherungskopien gelten gesonderte Fristen.
        </p>
        <p>
          Bestätigte Anmeldungen speichern wir, bis die Testphase
          abgeschlossen ist oder du dich abmeldest — je nachdem, was zuerst
          eintritt.
        </p>
      </Prose>

      <Prose heading="Wo die Warteliste gespeichert ist">
        <p>
          Die Anmeldungen liegen in einer Datenbank von{" "}
          <strong>Supabase</strong> (Supabase Pte. Ltd., Singapur) in einem
          Rechenzentrum in <strong>Frankfurt am Main</strong>. Mit Supabase
          besteht ein Auftragsverarbeitungsvertrag; soweit bei Support oder
          Wartung ein Zugriff von außerhalb der EU möglich ist, gelten
          Standardvertragsklauseln (Art. 46 Abs. 2 lit. c DSGVO).
        </p>
        <p>
          Rechtsgrundlage für die Warteliste ist Art. 6 Abs. 1 lit. b DSGVO —
          du bittest uns, dich für eine Testeinladung vorzumerken. Für die
          optionalen Neuigkeiten ist es deine Einwilligung (Art. 6 Abs. 1 lit. a
          DSGVO). Den Nachweis der Bestätigung speichern wir nach Art. 6 Abs. 1
          lit. c und f DSGVO. Ohne E-Mail-Adresse ist keine Anmeldung möglich. Bei der Frage nach
          dem Herkunftskanal kannst du Keine Angabe wählen.
        </p>
      </Prose>

      <Prose heading="Frag evi (Produktfragen)">
        <p>
          Auf der Seite <a href="/frag-evi">Frag evi</a> kannst du evi Fragen
          zum geplanten Angebot stellen. Die letzten bis zu acht Nachrichten werden
          dafür an unseren Server und von dort an <strong>Anthropic</strong>{" "}
          (Anthropic, PBC, USA) übertragen, dessen KI-Modell die Antwort
          erzeugt. Die Anwendung speichert den Gesprächsinhalt nicht in einer
          Datenbank oder in ihren normalen Protokollen. Sie verknüpft ihn nicht
          mit deiner Anmeldung. Bei Anthropic kann eine Aufbewahrung stattfinden,
          etwa für Sicherheitsprüfungen. Eine ausschließliche Verarbeitung in
          der EU oder eine Aufbewahrung von null Tagen ist nicht zugesagt.
          Einzelheiten nennt Anthropic in seinen
          <a href="https://platform.claude.com/docs/en/manage-claude/api-and-data-retention"> Angaben zur Datenaufbewahrung</a>.
        </p>
        <p>
          <strong>
            Bitte gib im Chat keine Angaben zu deiner Gesundheit, deinem
            Befinden oder andere persönliche Daten ein.
          </strong>{" "}
          Die Vorschau beantwortet Fragen zu evi — sie ist noch nicht der
          Begleiter selbst.
        </p>
        <p>
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse,
          Fragen zu unserem Angebot zu beantworten). Mit Anthropic besteht ein
          Auftragsverarbeitungsvertrag; die Übermittlung in die USA stützt sich
          auf Standardvertragsklauseln (Art. 46 Abs. 2 lit. c DSGVO).
        </p>
      </Prose>

      <Prose heading="Statistik">
        <p>
          Wir möchten verstehen, wie viele Menschen die Seite erreichen, woher
          sie kommen und an welcher Stelle sie abbrechen. Im Code ist dafür PostHog vorgesehen.
          Es startet nur mit einem konfigurierten Schlüssel und
          <strong> nach deiner Zustimmung</strong>. Ohne
          Zustimmung wird das Analyse-Werkzeug nicht geladen und es wird kein
          Ereignis an PostHog übertragen. Auf den Bestätigungs- und
          Abmeldeseiten ist die Statistik unabhängig von deiner Entscheidung
          ausgeschlossen. Token-Parameter werden zusätzlich aus Ereignissen entfernt.
        </p>
        <p>
          Auch mit Zustimmung sind Sitzungsaufzeichnung und automatisches
          Erfassen von Klicks und Eingaben abgeschaltet. Übertragen werden nur
          festgelegte Ereignisse zum Ablauf (zum Beispiel: Seite aufgerufen,
          Formular begonnen, Anmeldung erfolgreich) sowie die
          Herkunftsinformationen. <strong>Formularinhalte</strong> — also deine
          E-Mail-Adresse oder dein Name — werden{" "}
          <strong>nie an die Statistik übertragen</strong>.
        </p>
        <p>
          Anbieter ist PostHog Inc. (USA); die Daten werden in der{" "}
          <strong>EU-Cloud von PostHog</strong> verarbeitet, wenn die im Code
          vorgesehene EU-Adresse konfiguriert bleibt. Mit
          Zustimmung setzt PostHog ein Cookie und nutzt den lokalen Speicher
          deines Browsers, um Aufrufe zusammenzufassen. Rechtsgrundlage ist deine
          Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG). Deine
          Entscheidung selbst merken wir uns im lokalen Speicher deines Browsers
          — das ist technisch erforderlich (§ 25 Abs. 2 TDDDG). Mit PostHog
          besteht ein Auftragsverarbeitungsvertrag; für einen möglichen Zugriff
          aus den USA gelten Standardvertragsklauseln.
        </p>
      </Prose>

      <Prose heading="Deine Entscheidung">
        <p>
          Du kannst der Statistik widersprechen, ohne dass die Seite dadurch
          eingeschränkt ist.
        </p>
        <p>
          Aus der Warteliste kommst du jederzeit wieder heraus:{" "}
          <strong>In jeder E-Mail von uns steht ein Abmeldelink.</strong> Ein
          Klick darauf öffnet die Abmeldeseite. Erst wenn du dort die Abmeldung
          bestätigst, wird dein Eintrag aus der Wartelisten-Datenbank entfernt.
          Bereits versandte E-Mails, Protokolle bei Dienstleistern und
          Sicherungskopien werden dadurch nicht sofort gelöscht.
          Alternativ genügt eine Nachricht an{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
        </p>
        <p>
          Wenn du gar nicht erst bestätigst, passiert ebenfalls nichts: Die
          Anfrage wird nach 30 Tagen automatisch gelöscht.
        </p>
      </Prose>

      <Prose heading="Deine Rechte">
        <p>
          Du hast das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16),
          Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18) und
          Datenübertragbarkeit (Art. 20). Eine Einwilligung kannst du jederzeit
          mit Wirkung für die Zukunft widerrufen (Art. 7 Abs. 3). Verarbeitungen
          auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO kannst du aus Gründen,
          die sich aus deiner besonderen Situation ergeben,{" "}
          <strong>widersprechen</strong> (Art. 21). Eine formlose E-Mail an{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> genügt.
        </p>
        <p>
          Du kannst dich außerdem bei einer Datenschutz-Aufsichtsbehörde
          beschweren (Art. 77 DSGVO), zum Beispiel bei der für uns zuständigen
          Berliner Beauftragten für Datenschutz und Informationsfreiheit,
          Alt-Moabit 59–61, 10555 Berlin.
        </p>
        <p>
          Automatisierte Entscheidungen im Sinne von Art. 22 DSGVO treffen wir
          auf dieser Seite nicht.
        </p>
      </Prose>

      <Prose heading="Stand">
        <p>
          10. Dezember 2026. Wir passen diese Erklärung an, wenn sich die Seite
          ändert — spätestens, wenn die evi-App selbst startet.
        </p>
      </Prose>
    </PageShell>
  );
}
