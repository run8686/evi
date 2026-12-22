import { COMPANY, SUPPORT_EMAIL } from "@/lib/constants";
import type { InlineImage } from "@/lib/mail/send.server";
import {
  ARTEN,
  BKK,
  EINSTIEGE,
  FUNKTIONEN,
  GROESSE_NA,
  GROESSEN,
  INTERESSEN,
  type Anfrage,
} from "./felder";
import { MAIL_LOGO } from "./mail-logo";

export type Mail = {
  subject: string;
  text: string;
  html: string;
  inlineImages?: readonly InlineImage[];
};

function escapeHtml(wert: string): string {
  return wert
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function label(
  liste: readonly (readonly [string, string])[],
  wert: string | null,
): string | null {
  return liste.find(([w]) => w === wert)?.[1] ?? wert;
}

/** Mail 1: alle Angaben als einfache Tabelle an das Team. */
export function teamMail(a: Anfrage, zeitpunkt: Date): Mail {
  const zeilen: [string, string | null][] = [
    ["Einstieg", label(EINSTIEGE, a.einstieg)],
    ["Organisation", a.organisation],
    ["Art der Organisation", label(ARTEN, a.art)],
    ["Name", a.name],
    ["E-Mail", a.email],
    ["Telefon", a.telefon],
    ["Funktion", label(FUNKTIONEN, a.funktion)],
    ["Größe", label([...GROESSEN, GROESSE_NA], a.groesse)],
    ["Betriebskrankenkasse", label(BKK, a.bkk)],
    ["Name der Betriebskrankenkasse", a.bkk_name],
    ["Interesse", label(INTERESSEN, a.interesse)],
    ["Nachricht", a.nachricht],
    [
      "Zeitpunkt",
      zeitpunkt.toLocaleString("de-DE", {
        timeZone: "Europe/Berlin",
        dateStyle: "medium",
        timeStyle: "short",
      }),
    ],
    ["Quelle", a.quelle],
  ];
  return {
    subject: `Neue Anfrage: ${a.organisation} (${a.einstieg})`,
    text: zeilen.map(([k, v]) => `${k}: ${v ?? "–"}`).join("\n"),
    html: `<table cellpadding="6" style="border-collapse:collapse;font-family:sans-serif;font-size:15px">${zeilen
      .map(
        ([k, v]) =>
          `<tr><th align="left" valign="top">${k}</th><td style="white-space:pre-wrap">${escapeHtml(v ?? "–")}</td></tr>`,
      )
      .join("")}</table>`,
  };
}

/** Mail 2: Bestätigung, Wortlaut vom Team vorgegeben. */
export function bestaetigungsMail(a: Anfrage): Mail {
  const text = `Guten Tag ${a.name},

danke für Ihre Anfrage. Sie ist bei uns angekommen.

So geht es weiter:
1. Wir lesen Ihre Anfrage und melden uns persönlich.
2. Wir vereinbaren ein Gespräch von etwa 30 Minuten.
3. Wir zeigen Ihnen evi und besprechen, was zu Ihnen passt.

Bei Fragen erreichen Sie uns unter ${SUPPORT_EMAIL}.

Viele Grüße
Ihr evi-Team

${COMPANY.legalName} · ${COMPANY.street} · ${COMPANY.city}
Geschäftsführer: ${COMPANY.geschaeftsfuehrer.join(", ")}`;
  return {
    subject: "Ihre Anfrage bei evi",
    text,
    html: `<div style="white-space:pre-line;font-family:sans-serif;font-size:16px;line-height:1.5">${escapeHtml(text)}</div><div style="margin-top:24px"><img src="cid:${MAIL_LOGO.contentId}" width="120" height="54" alt="evi" style="display:block;width:120px;height:54px;border:0"></div>`,
    inlineImages: [MAIL_LOGO],
  };
}
