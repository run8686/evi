export type FaqItem = { question: string; answer: string };
export type FaqGroup = { title: string; items: readonly FaqItem[] };

export const FAQ_GROUPS: readonly FaqGroup[] = [{
  title: "Gut zu wissen",
  items: [
    { question: "Was ist evi – und kann ich es schon nutzen?", answer: "evi ist ein digitaler Begleiter mit KI in Entwicklung. Geplant ist Raum für Gespräche über Alltag, Beziehungen und Entscheidungen. Die App ist noch nicht öffentlich nutzbar. Du kannst dich für eine spätere Testeinladung vormerken." },
    { question: "Was kostet evi?", answer: "Für dich kostenlos, über deinen Arbeitgeber. So planen wir das Angebot. Deine Vormerkung schließt kein kostenpflichtiges Abo ab." },
    { question: "Für wen ist evi geplant?", answer: "Für Erwachsene ab 18, die auf Deutsch über ihren Alltag nachdenken möchten. Dafür muss keine Erkrankung vorliegen. evi bietet keine Psychotherapie und ersetzt keine ärztliche Behandlung." },
    { question: "Sind menschliche Begleitung und Erinnerungen schon verfügbar?", answer: "Nein. Menschliche Begleitung und Erinnerungen über Gespräche hinweg sind geplant. Welche Funktionen du testen kannst, steht später in deiner Einladung. evi ist kein Krisendienst." },
    { question: "Was passiert nach der Anmeldung?", answer: "Du erhältst eine E-Mail, um deine Adresse zu bestätigen. Falls du sie noch nicht bestätigt hast, kann eine einmalige Erinnerung folgen. Danach melden wir uns, wenn eine passende Testwelle öffnet. Zusätzliche Entwicklungsneuigkeiten bekommst du nur, wenn du sie im Formular ausdrücklich auswählst. Jede Mail enthält eine Abmeldemöglichkeit." },
    { question: "Was passiert mit meinen Daten?", answer: "Im Formular brauchen wir deine E-Mail-Adresse und eine Auswahl dazu, wie du von evi erfahren hast. Du kannst Keine Angabe wählen. Vorname und Neuigkeiten sind freiwillig. Das Formular fragt keine Gesundheitsdaten ab. Wie die Website und Frag evi Daten verarbeiten, steht im Datenschutz." },
  ],
}];
