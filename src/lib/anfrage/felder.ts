/**
 * Felder, Auswahllisten und Prüfregeln des Formulars „Frühen Zugang sichern“.
 *
 * Browser und Server prüfen mit derselben Funktion. Die Listen müssen zu den
 * check-Bedingungen der Tabelle public.anfragen passen.
 */

type Optionen = readonly (readonly [wert: string, label: string])[];

export const EINSTIEGE = [
  ["unternehmen", "Für mein Unternehmen"],
  ["partner", "Als Partnerorganisation"],
  ["forschung", "Forschung oder Austausch"],
] as const;
export type Einstieg = (typeof EINSTIEGE)[number][0];

export const ARTEN: Optionen = [
  ["eap", "Mitarbeiterberatung / EAP"],
  ["psychosozial", "Psychosoziale Beratung"],
  ["kasse", "Krankenkasse oder BKK"],
  ["versicherung", "Versicherung"],
  ["plattform", "Gesundheitsplattform oder -anbieter"],
  ["reha", "Rehabilitation"],
  ["hochschule", "Hochschule oder Forschung"],
  ["oeffentlich", "Öffentliche Einrichtung"],
  ["sonstiges", "Sonstiges"],
];

export const FUNKTIONEN: Optionen = [
  ["gf", "Geschäftsführung / Founder"],
  ["hr", "HR / People & Culture"],
  ["bgm", "Betriebliches Gesundheitsmanagement"],
  ["betriebsmedizin", "Betriebsmedizin"],
  ["fuehrung", "Führungskraft"],
  ["betriebsrat", "Betriebsrat"],
  ["innovation", "Innovation / Digitalisierung"],
  ["bizdev", "Business Development / Partnerschaften"],
  ["forschung", "Forschung / Wissenschaft"],
  ["sonstiges", "Sonstiges"],
];

export const GROESSEN: Optionen = [
  ["1-49", "1–49"],
  ["50-249", "50–249"],
  ["250-999", "250–999"],
  ["1000-4999", "1.000–4.999"],
  ["5000-9999", "5.000–9.999"],
  ["10000+", "10.000+"],
];
/** Nur für Partner und Forschung. */
export const GROESSE_NA = ["na", "nicht zutreffend"] as const;

export const BKK: Optionen = [
  ["ja", "Ja"],
  ["nein", "Nein"],
  ["unklar", "Weiß ich nicht"],
];

export const INTERESSEN: Optionen = [
  ["einfuehren", "evi in unserem Unternehmen einführen"],
  ["partnerschaft", "Entwicklungspartnerschaft"],
  ["einbinden", "evi in unser bestehendes Angebot einbinden"],
  ["forschung", "Forschung und Evaluation"],
  ["datenschutz", "Datenschutz und Betriebsrat"],
  ["austausch", "Allgemeiner Austausch"],
];

export const VORAUSWAHL: Record<Einstieg, string> = {
  unternehmen: "einfuehren",
  partner: "partnerschaft",
  forschung: "forschung",
};

export const LAENGEN = {
  organisation: 200,
  name: 120,
  email: 254,
  telefon: 40,
  bkk_name: 120,
  nachricht: 2000,
  quelle: 60,
} as const;

/** Reihenfolge wie im Formular: Der Fokus springt aufs erste fehlerhafte Feld. */
export const FELDER = [
  "organisation",
  "art",
  "name",
  "email",
  "telefon",
  "funktion",
  "groesse",
  "bkk",
  "bkk_name",
  "interesse",
  "nachricht",
] as const;
export type Feld = (typeof FELDER)[number];

export type Werte = Record<Feld, string>;
export type Fehler = Partial<Record<Feld | "einstieg", string>>;

/** Fertig geprüfter Datensatz, Spalten wie in public.anfragen. */
export type Anfrage = {
  einstieg: Einstieg;
  organisation: string;
  art: string | null;
  name: string;
  email: string;
  telefon: string | null;
  funktion: string;
  groesse: string | null;
  bkk: string | null;
  bkk_name: string | null;
  interesse: string;
  nachricht: string | null;
  quelle: string | null;
};

const AUSWAHL_FEHLT = "Bitte wählen Sie eine Option.";
const EMAIL_FALSCH = "Bitte prüfen Sie die E-Mail-Adresse.";

const enthaelt = (liste: Optionen, wert: string) =>
  liste.some(([w]) => w === wert);

/** Meldung zu einem Feld, oder null, wenn die Angabe in Ordnung ist. */
export function pruefeFeld(
  feld: Feld,
  rohwert: string,
  einstieg: Einstieg,
): string | null {
  const wert = rohwert.trim();
  const unternehmen = einstieg === "unternehmen";
  switch (feld) {
    case "organisation":
      return wert && wert.length <= LAENGEN.organisation
        ? null
        : "Bitte geben Sie den Namen Ihrer Organisation an.";
    case "name":
      return wert && wert.length <= LAENGEN.name
        ? null
        : "Bitte geben Sie Ihren Namen an.";
    case "email":
      if (!wert) return "Bitte geben Sie Ihre E-Mail-Adresse an.";
      return wert.length <= LAENGEN.email &&
        /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(wert)
        ? null
        : EMAIL_FALSCH;
    case "telefon":
      return /^[0-9 +]{0,40}$/.test(wert)
        ? null
        : "Bitte geben Sie nur Ziffern, Leerzeichen und + an.";
    case "art":
      return einstieg !== "partner" || enthaelt(ARTEN, wert)
        ? null
        : AUSWAHL_FEHLT;
    case "funktion":
      return enthaelt(FUNKTIONEN, wert) ? null : AUSWAHL_FEHLT;
    case "groesse":
      if (!wert) return unternehmen ? AUSWAHL_FEHLT : null;
      return enthaelt(GROESSEN, wert) ||
        (!unternehmen && wert === GROESSE_NA[0])
        ? null
        : AUSWAHL_FEHLT;
    case "bkk":
      return !unternehmen || !wert || enthaelt(BKK, wert)
        ? null
        : AUSWAHL_FEHLT;
    case "interesse":
      return enthaelt(INTERESSEN, wert) ? null : AUSWAHL_FEHLT;
    // Im Browser begrenzt maxLength die Eingabe, der Server kürzt nicht still.
    case "bkk_name":
      return wert.length <= LAENGEN.bkk_name
        ? null
        : `Bitte höchstens ${LAENGEN.bkk_name} Zeichen.`;
    case "nachricht":
      return wert.length <= LAENGEN.nachricht
        ? null
        : "Bitte höchstens 2.000 Zeichen.";
  }
}

export function pruefeAlle(werte: Werte, einstieg: Einstieg): Fehler {
  const fehler: Fehler = {};
  for (const feld of FELDER) {
    const meldung = pruefeFeld(feld, werte[feld], einstieg);
    if (meldung) fehler[feld] = meldung;
  }
  return fehler;
}

function istEinstieg(wert: unknown): wert is Einstieg {
  return EINSTIEGE.some(([w]) => w === wert);
}

/** Prüft einen unbekannten JSON-Körper und liefert Datensatz oder Meldungen. */
export function liesAnfrage(
  koerper: Record<string, unknown>,
): { ok: true; anfrage: Anfrage } | { ok: false; fehler: Fehler } {
  const einstieg = koerper.einstieg;
  if (!istEinstieg(einstieg)) {
    return { ok: false, fehler: { einstieg: AUSWAHL_FEHLT } };
  }

  const text = (name: string) => {
    const wert = koerper[name];
    return typeof wert === "string" ? wert.trim() : "";
  };
  const werte = Object.fromEntries(
    FELDER.map((feld) => [feld, text(feld)]),
  ) as Werte;
  // Einzeilige Felder landen in Betreff und Anrede der Mails.
  werte.organisation = werte.organisation.replace(/\s+/g, " ");
  werte.name = werte.name.replace(/\s+/g, " ");

  const fehler = pruefeAlle(werte, einstieg);
  if (Object.keys(fehler).length > 0) return { ok: false, fehler };

  const unternehmen = einstieg === "unternehmen";
  const quelle = text("quelle");
  return {
    ok: true,
    anfrage: {
      einstieg,
      organisation: werte.organisation,
      art: einstieg === "partner" ? werte.art : null,
      name: werte.name,
      email: werte.email,
      telefon: werte.telefon || null,
      funktion: werte.funktion,
      groesse: werte.groesse || null,
      bkk: (unternehmen && werte.bkk) || null,
      bkk_name:
        (unternehmen && werte.bkk === "ja" && werte.bkk_name) || null,
      interesse: werte.interesse,
      nachricht: werte.nachricht || null,
      quelle: /^\/[a-z-]*$/.test(quelle)
        ? quelle.slice(0, LAENGEN.quelle)
        : null,
    },
  };
}

const FREEMAIL = [
  "gmail.",
  "googlemail.",
  "gmx.",
  "web.de",
  "t-online.",
  "outlook.",
  "hotmail.",
  "yahoo.",
  "icloud.",
];

export function istFreemail(email: string): boolean {
  const domain = email.split("@")[1]?.trim().toLowerCase();
  return Boolean(domain && FREEMAIL.some((f) => domain.startsWith(f)));
}
