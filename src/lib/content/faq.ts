export type FaqItem = { question: string; answer: string };
export type FaqGroup = { title: string; items: readonly FaqItem[] };

export const FAQ_GROUPS: readonly FaqGroup[] = [
  {
    title: "Gut zu wissen",
    items: [
      {
        question: "Was genau ist evi – und kann ich es schon nutzen?",
        answer:
          "evi ist ein digitaler Begleiter mit KI in Entwicklung. Er soll dir helfen, Gedanken zu sortieren, persönliche Situationen besser zu verstehen und nächste Schritte zu finden. Die App ist noch nicht öffentlich nutzbar. Auf der Early-Access-Liste kannst du dich für eine spätere Testeinladung vormerken.",
      },
      {
        question: "Bleibt evi wirklich kostenlos?",
        answer:
          "Ja. Für Endnutzer soll evi dauerhaft kostenlos bleiben, nicht nur während des Tests. Das ist unsere langfristige Produktentscheidung. Die Finanzierung über mögliche Partner und Förderung ist noch im Aufbau; deine Anmeldung schließt kein kostenpflichtiges Abo ab.",
      },
      {
        question: "Ist evi auch für mich, wenn ich keine Therapie brauche?",
        answer:
          "Ja. Du musst weder erkrankt noch auf der Suche nach Behandlung sein. evi soll Erwachsenen ab 18 helfen, auf Deutsch über Alltag, Beziehungen, Entscheidungen oder Sorgen um andere nachzudenken. Es soll auch Raum für solche Themen bieten, wenn du bereits professionelle Unterstützung erhältst – ohne Therapie oder ärztliche Versorgung zu ersetzen.",
      },
      {
        question: "Sind EVI Guides und Memory schon verfügbar?",
        answer:
          "Nein, eine Verfügbarkeit sagen wir noch nicht zu. EVI Guides, ein steuerbarer persönlicher Kontext und ein Erinnerungstagebuch sind Teil der Produktplanung und noch nicht nutzbar. Eine ständige Erreichbarkeit von EVI Guides sagen wir nicht zu, und es gibt keine garantierte menschliche Übernahme in einer Krise. Welche Funktionen du tatsächlich testen kannst, beschreiben wir in deiner Einladung.",
      },
      {
        question: "Was passiert nach der Anmeldung?",
        answer:
          "Du erhältst eine E-Mail, um deine Adresse zu bestätigen. Falls du sie noch nicht bestätigt hast, kann eine einmalige Erinnerung folgen. Danach melden wir uns, wenn eine passende Testwelle öffnet. Zusätzliche Entwicklungsneuigkeiten bekommst du nur, wenn du sie im Formular ausdrücklich auswählst. Jede Mail enthält eine Abmeldemöglichkeit.",
      },
      {
        question: "Was passiert mit meinen Daten?",
        answer:
          "Für die Vormerkung brauchen wir deine E-Mail-Adresse; ein Vorname und Entwicklungsneuigkeiten sind optional. Im Formular fragen wir keine Gesundheitsdaten ab. Die Datenschutzerklärung erläutert die Verarbeitung auf dieser Website einschließlich „Frag evi“. Wie persönliche Gespräche in der späteren App verarbeitet werden, muss vor ihrer Nutzung verständlich beschrieben sein.",
      },
    ],
  },
];
