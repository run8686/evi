import type { Metadata } from "next";

import { Meldung } from "@/components/site/meldung";
import { TextLink } from "@/components/ui/bausteine";
import { confirmWaitlist } from "@/lib/waitlist/confirm";

export const metadata: Metadata = {
  title: "Warteliste bestätigen",
  description: "Bestätige deinen Platz auf der evi-Warteliste.",
  // Confirmation URLs carry a token and must never end up in an index.
  robots: { index: false, follow: false },
};

function first(value: string | string[] | undefined): string | null {
  if (typeof value === "string") return value.length > 0 ? value : null;
  if (Array.isArray(value)) return first(value[0]);
  return null;
}

/**
 * Double opt-in confirmation.
 *
 * A GET only ever renders a button — it never confirms anything. Mail scanners
 * prefetch links, so confirming on GET would mark people as confirmed who
 * never clicked, and the proof of consent would be worthless. The confirmation
 * happens on submit.
 */
export default async function ConfirmWaitlistPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const status = first(params.status);
  const token = first(params.token);

  if (status) return <Result status={status} />;
  if (token) return <ConfirmPrompt token={token} />;
  return <Result status="invalid" />;
}

function ConfirmPrompt({ token }: { token: string }) {
  return (
    <Meldung
      titel="Fast geschafft"
      text="Ein Klick noch: Bestätige, dass diese E-Mail-Adresse dir gehört. Danach stehst du auf der Warteliste und wir melden uns, sobald ein Platz für dich frei ist."
    >
      <form action={confirmWaitlist}>
        <input type="hidden" name="token" value={token} />
        <button type="submit" className="btn btn-p">
          Platz bestätigen
        </button>
      </form>
    </Meldung>
  );
}

type ResultCopy = {
  title: string;
  body: string;
};

const RESULTS: Record<string, ResultCopy> = {
  confirmed_reminder_pending: {
    title: "Bestätigt. Du bist dabei.",
    body: "Dein Platz auf der Warteliste ist bestätigt. Eine bereits geplante Erinnerung konnten wir nicht stoppen. Sie kann dich noch erreichen. Du musst dich nicht erneut anmelden.",
  },
  confirmed: {
    title: "Bestätigt. Du bist dabei.",
    body: "Wir öffnen evi schrittweise für erste Tester:innen und melden uns, sobald ein Platz für dich frei ist. Kein Abo, keine Kosten, keine Verpflichtung.",
  },
  already: {
    title: "Das war schon bestätigt.",
    body: "Du stehst bereits auf der Warteliste — du musst nichts weiter tun. Wir melden uns, sobald ein Platz für dich frei ist.",
  },
  expired: {
    title: "Dieser Link ist abgelaufen.",
    body: "Bestätigungslinks gelten sieben Tage.",
  },
  invalid: {
    title: "Dieser Link funktioniert nicht.",
    body: "Möglicherweise ist er unvollständig kopiert worden oder es gibt inzwischen einen neueren.",
  },
  unavailable: {
    title: "Das hat gerade nicht geklappt.",
    body: "Wir konnten deine Bestätigung im Moment nicht speichern. Bitte versuch es in ein paar Minuten noch einmal — dein Link bleibt gültig.",
  },
};

function Result({ status }: { status: string }) {
  const copy = RESULTS[status] ?? RESULTS.invalid;

  return (
    <Meldung titel={copy.title} text={copy.body}>
      <TextLink href="/">Zurück zur Startseite</TextLink>
    </Meldung>
  );
}
