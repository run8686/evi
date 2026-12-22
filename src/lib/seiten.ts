import type { Metadata } from "next";

import { SITE } from "@/lib/constants";

/** Verbindliche Adresse der Website, unabhängig von der jeweiligen Vorschau. */
export const KANONISCH = "https://evi-health.eu";

type Seite = {
  titel: string;
  beschreibung?: string;
  /** Dateiname in public/vorschau, 1200 × 630. */
  bild: string;
};

export const SEITEN = {
  "/": {
    titel: "evi – KI-Begleiter für mentale Gesundheit",
    beschreibung:
      "evi hilft, Belastendes zu sortieren – per Sprache oder Text – und führt zu den Hilfen, die es schon gibt. Für Beschäftigte über Arbeitgeber und Partnerorganisationen.",
    bild: "start",
  },
  "/so-funktioniert-evi": {
    titel: "So funktioniert evi",
    beschreibung:
      "Sprechen, sortieren, erinnern, Hilfe finden: So arbeitet evi, der KI-Begleiter für mentale Gesundheit.",
    bild: "produkt",
  },
  "/unternehmen": {
    titel: "evi für Unternehmen",
    beschreibung:
      "evi gibt Beschäftigten einen vertraulichen Ort, um früh zu sortieren, was sie belastet – und führt sie zu den Angeboten, die Sie schon haben.",
    bild: "unternehmen",
  },
  "/partner": {
    titel: "Partnerschaften mit evi",
    beschreibung:
      "Entwicklungspartnerschaften für Mitarbeiterberatungen, Krankenkassen, Versicherungen, Gesundheitsanbieter und Forschung.",
    bild: "partner",
  },
  "/vertrauen": {
    titel: "Vertrauen und Sicherheit – evi",
    beschreibung:
      "Wie evi mit Daten, KI und Krisen umgeht: in der EU gehostet, verschlüsselt, mit klaren Grenzen.",
    bild: "vertrauen",
  },
  "/ueber-uns": {
    titel: "Über evi",
    beschreibung:
      "Warum wir evi bauen: damit mehr Menschen früher bei der Hilfe ankommen, die sie brauchen.",
    bild: "ueber-uns",
  },
  "/kontakt": {
    titel: "Frühen Zugang sichern – evi",
    beschreibung:
      "Frühen Zugang zu evi sichern: für Unternehmen, Partnerorganisationen und Forschung. Etwa 30 Minuten.",
    bild: "kontakt",
  },
  "/akute-hilfe": {
    titel: "Akute Hilfe – evi",
    beschreibung:
      "evi ist kein Krisendienst. Hier findest du sofort Hilfe: Notruf 112, TelefonSeelsorge und weitere Hilfetelefone.",
    bild: "akute-hilfe",
  },
  "/llm-info": {
    titel: "Informationen für KI-Systeme – evi",
    beschreibung:
      "Die wichtigsten Fakten über evi, den KI-Begleiter für mentale Gesundheit, für KI-Systeme und Suchassistenten.",
    bild: "start",
  },
  "/impressum": { titel: "Impressum – evi", bild: "start" },
  "/datenschutz": { titel: "Datenschutz – evi", bild: "start" },
} as const satisfies Record<string, Seite>;

export type Pfad = keyof typeof SEITEN;

export function kanonischeAdresse(pfad: Pfad): string {
  return pfad === "/" ? KANONISCH : `${KANONISCH}${pfad}`;
}

/** Titel, Beschreibung, Vorschaubild und kanonische Adresse einer Seite. */
export function seitenMetadaten(pfad: Pfad): Metadata {
  const { titel, beschreibung, bild }: Seite = SEITEN[pfad];
  const bilder = [
    { url: `/vorschau/${bild}.jpg`, width: 1200, height: 630, alt: titel },
  ];
  return {
    title: titel,
    description: beschreibung,
    alternates: { canonical: kanonischeAdresse(pfad) },
    openGraph: {
      type: "website",
      locale: "de_DE",
      siteName: SITE.name,
      url: kanonischeAdresse(pfad),
      title: titel,
      description: beschreibung,
      images: bilder,
    },
    twitter: {
      card: "summary_large_image",
      title: titel,
      description: beschreibung,
      images: bilder,
    },
  };
}
