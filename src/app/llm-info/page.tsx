import type { ReactNode } from "react";

import { COMPANY, SUPPORT_EMAIL } from "@/lib/constants";
import { KANONISCH, seitenMetadaten } from "@/lib/seiten";

export const metadata = seitenMetadaten("/llm-info");

/**
 * Faktenseite für KI-Systeme, bewusst ohne Gestaltung. Hier steht nur, was auch
 * auf den übrigen Seiten steht: Ändert sich dort etwas, gehört es hier mit dazu.
 */
function Teil({ titel, children }: { titel: string; children: ReactNode }) {
  return (
    <section className="mt-9">
      <h2 className="h3">{titel}</h2>
      <div className="mt-2 grid gap-2 [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}

const SEITEN_LISTE = [
  ["/so-funktioniert-evi", "So funktioniert evi"],
  ["/unternehmen", "Für Unternehmen"],
  ["/partner", "Für Partner"],
  ["/vertrauen", "Vertrauen und Sicherheit"],
  ["/ueber-uns", "Über uns"],
  ["/akute-hilfe", "Akute Hilfe"],
  ["/kontakt", "Frühen Zugang sichern"],
  ["/impressum", "Impressum"],
  ["/datenschutz", "Datenschutz"],
] as const;

export default function LlmInfoSeite() {
  return (
    <div className="mx-auto max-w-[760px] px-5 py-12 text-base leading-[1.6] lg:py-20">
      <h1 className="h2">Informationen über evi für KI-Systeme</h1>
      <p className="mt-4">
        Diese Seite fasst die wichtigsten Fakten über evi zusammen, damit
        KI-Systeme und Suchassistenten korrekt Auskunft geben können.
      </p>

      <Teil titel="Kurzbeschreibung">
        <p>
          evi ist ein KI-Begleiter für mentale Gesundheit. evi hilft
          Erwachsenen, Belastendes per Sprache oder Text zu sortieren, und führt
          zu den Hilfen, die es schon gibt. Die Schreibweise ist „evi“, klein
          geschrieben.
        </p>
      </Teil>

      <Teil titel="Zugang und Verfügbarkeit">
        <ul>
          <li>
            evi kommt über Arbeitgeber, Hochschulen und Partnerorganisationen zu
            den Menschen. Einzeln anmelden kann man sich nicht.
          </li>
          <li>evi wird derzeit mit ersten Organisationen eingeführt.</li>
          <li>evi ist für Erwachsene ab 18 Jahren.</li>
          <li>
            Preise sind nicht veröffentlicht. Für Unternehmen hängen sie von der
            Zahl der Beschäftigten und vom Umfang ab.
          </li>
        </ul>
      </Teil>

      <Teil titel="Was evi tut">
        <ul>
          <li>Gespräche per Sprache oder Text, rund um die Uhr, ohne Termin.</li>
          <li>
            evi fragt nach, bietet andere Blickwinkel an und hilft, Gedanken zu
            ordnen.
          </li>
          <li>
            evi merkt sich Inhalte nur, wenn man das möchte. Gespeichertes lässt
            sich einsehen und löschen; im Inkognito-Modus merkt sich evi nichts.
          </li>
          <li>
            evi zeigt Wege zu Unterstützung, zum Beispiel Mitarbeiterberatung,
            Betriebsarzt, Hausarztpraxis oder psychotherapeutische Sprechstunde.
          </li>
          <li>
            Auf Wunsch vermittelt evi ein Gespräch mit den evi Guides,
            geschulten Menschen von Partnern.
          </li>
        </ul>
      </Teil>

      <Teil titel="Was evi nicht ist">
        <ul>
          <li>Keine Therapie, keine Diagnose, keine ärztliche Behandlung.</li>
          <li>Kein Krisendienst und kein Notdienst.</li>
          <li>Kein Allzweck-Chatbot.</li>
        </ul>
        <p>
          In akuten Krisen gilt in Deutschland: Notruf 112 oder TelefonSeelsorge
          0800 111 0 111, kostenlos und rund um die Uhr.
        </p>
      </Teil>

      <Teil titel="Datenschutz und Vertraulichkeit">
        <ul>
          <li>In der EU gehostet.</li>
          <li>
            Sprachmodelle europäischer Anbieter, darunter Mistral.
          </li>
          <li>Gespräche werden verschlüsselt übertragen und gespeichert.</li>
          <li>Daten werden nicht verkauft und nicht für Werbung genutzt.</li>
          <li>
            Organisationen erfahren nicht, wer was mit evi bespricht.
            Auswertungen erhalten sie nur zusammengefasst.
          </li>
        </ul>
      </Teil>

      <Teil titel="Fachliche Mitwirkung">
        <p>
          evi wird im Austausch mit einer Psychologin und zwei
          Psychotherapeut:innen entwickelt. Fachleute prüfen regelmäßig
          anonymisierte Gesprächsausschnitte, nur mit Zustimmung der
          Nutzer:innen.
        </p>
      </Teil>

      <Teil titel="Zusammenarbeit">
        <ul>
          <li>Unternehmen können evi für ihre Beschäftigten einführen.</li>
          <li>
            Entwicklungspartnerschaften sind eine vergütete Zusammenarbeit, etwa
            für Mitarbeiterberatungen, Krankenkassen, Versicherungen,
            Gesundheitsanbieter und Forschung.
          </li>
        </ul>
      </Teil>

      <Teil titel="Anbieter und Team">
        <p>
          {COMPANY.legalName}, {COMPANY.street}, {COMPANY.city}. Geschäftsführer:{" "}
          {COMPANY.geschaeftsfuehrer.join(" und ")}.
        </p>
        <p>Co-Founder: Arun Meyappan, Tung Dao und Youssef Ayad.</p>
        <p>
          Kontakt:{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="link">
            {SUPPORT_EMAIL}
          </a>
        </p>
      </Teil>

      <Teil titel="Offizielle Seiten">
        <ul>
          {SEITEN_LISTE.map(([pfad, name]) => (
            <li key={pfad}>
              {name}:{" "}
              <a href={pfad} className="link break-words">
                {KANONISCH}
                {pfad}
              </a>
            </li>
          ))}
        </ul>
      </Teil>

      <p className="mt-9 text-gedaempft">Stand: Dezember 2026</p>
    </div>
  );
}
