import { liesAnfrage, type Anfrage } from "@/lib/anfrage/felder";
import { bestaetigungsMail, teamMail } from "@/lib/anfrage/mails";
import { ipAus, istBegrenzt } from "@/lib/anfrage/ratenbegrenzung.server";
import { SUPPORT_EMAIL } from "@/lib/constants";
import { sendMail } from "@/lib/mail/send.server";
import { getWaitlistClient as getAnonClient } from "@/lib/supabase/waitlist-client.server";

const MINDESTZEIT_MS = 3000;
const DB_TIMEOUT_MS = 10_000;
/** Reichlich für alle Felder zusammen, zu wenig, um Speicher zu füllen. */
const MAX_ZEICHEN = 20_000;

const erfolg = () => Response.json({ ok: true });
const fehlschlag = (status: number) =>
  Response.json({ ok: false }, { status });

async function liesKoerper(
  request: Request,
): Promise<Record<string, unknown> | null> {
  try {
    const roh = await request.text();
    if (roh.length > MAX_ZEICHEN) return null;
    const json: unknown = JSON.parse(roh);
    return json && typeof json === "object" && !Array.isArray(json)
      ? (json as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

/** Bots bekommen dieselbe Antwort wie Menschen, gespeichert wird nichts. */
function istSpam(koerper: Record<string, unknown>): boolean {
  if (koerper.website) return true;
  return !(
    typeof koerper.dauer_ms === "number" && koerper.dauer_ms >= MINDESTZEIT_MS
  );
}

async function speichere(anfrage: Anfrage): Promise<boolean> {
  const client = getAnonClient();
  if (!client) {
    console.error("[anfrage] Supabase ist nicht konfiguriert");
    return false;
  }
  try {
    // Ohne .select(): Der öffentliche Schlüssel darf nur einfügen, nicht lesen.
    const { error } = await client
      .from("anfragen")
      .insert(anfrage)
      .abortSignal(AbortSignal.timeout(DB_TIMEOUT_MS));
    if (!error) return true;
    // Nur der Code: Die Meldung kann Teile der Anfrage enthalten.
    console.error("[anfrage] Speichern fehlgeschlagen", {
      code: error.code || "transport",
    });
  } catch {
    console.error("[anfrage] Speichern fehlgeschlagen", { code: "exception" });
  }
  return false;
}

/** Die Anfrage ist schon gespeichert: Mailfehler werden nur protokolliert. */
async function verschickeMails(anfrage: Anfrage): Promise<void> {
  const from = process.env.ANFRAGE_ABSENDER;
  const empfaenger = process.env.ANFRAGE_EMPFAENGER;
  if (!from || !empfaenger) {
    console.error("[anfrage] ANFRAGE_ABSENDER oder ANFRAGE_EMPFAENGER fehlt");
    return;
  }
  const [team, bestaetigung] = await Promise.all([
    sendMail({
      ...teamMail(anfrage, new Date()),
      from,
      to: empfaenger,
      replyTo: anfrage.email,
    }),
    sendMail({
      ...bestaetigungsMail(anfrage),
      from,
      to: anfrage.email,
      replyTo: SUPPORT_EMAIL,
    }),
  ]);
  if (!team.ok) {
    console.error("[anfrage] Team-Mail fehlgeschlagen", {
      grund: team.reason,
    });
  }
  if (!bestaetigung.ok) {
    console.error("[anfrage] Bestätigungsmail fehlgeschlagen", {
      grund: bestaetigung.reason,
    });
  }
}

export async function POST(request: Request): Promise<Response> {
  const koerper = await liesKoerper(request);
  if (!koerper) return fehlschlag(400);
  if (istSpam(koerper)) return erfolg();

  const ergebnis = liesAnfrage(koerper);
  if (!ergebnis.ok) {
    return Response.json({ fehler: ergebnis.fehler }, { status: 400 });
  }
  if (istBegrenzt(ipAus(request.headers))) return fehlschlag(429);

  if (!(await speichere(ergebnis.anfrage))) return fehlschlag(500);
  await verschickeMails(ergebnis.anfrage);
  return erfolg();
}
