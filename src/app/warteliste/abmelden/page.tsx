import type { Metadata } from "next";

import { Meldung } from "@/components/site/meldung";
import { TextLink } from "@/components/ui/bausteine";
import { unsubscribeFromWaitlist } from "@/lib/waitlist/unsubscribe";

export const metadata: Metadata = {
  title: "Von der Warteliste abmelden",
  description: "Entferne deine E-Mail-Adresse von der evi-Warteliste.",
  robots: { index: false, follow: false },
};

function first(value: string | string[] | undefined): string | null {
  if (typeof value === "string") return value.length > 0 ? value : null;
  if (Array.isArray(value)) return first(value[0]);
  return null;
}

/**
 * Removing an address from the waitlist.
 *
 * A GET only ever renders a button. Mail security scanners prefetch links, so
 * deleting on GET would let a corporate gateway quietly remove people who
 * never asked to be removed.
 */
export default async function UnsubscribePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const status = first(params.status);
  const token = first(params.token);

  if (status) return <Result status={status} />;
  if (token) return <UnsubscribePrompt token={token} />;
  return <Result status="not_listed" />;
}

function UnsubscribePrompt({ token }: { token: string }) {
  return (
    <Meldung
      titel="Adresse entfernen"
      text="Wir löschen deine E-Mail-Adresse dann vollständig aus der Warteliste. Das lässt sich nicht rückgängig machen."
    >
      <form action={unsubscribeFromWaitlist}>
        <input type="hidden" name="token" value={token} />
        <button type="submit" className="btn btn-o">
          Adresse endgültig löschen
        </button>
      </form>
    </Meldung>
  );
}

type ResultCopy = { title: string; body: string };

const RESULTS: Record<string, ResultCopy> = {
  removed: {
    title: "Erledigt. Deine Adresse ist gelöscht.",
    body: "Deine Adresse ist aus der Warteliste gelöscht. Eine schon geplante oder versandte Erinnerung kann dich noch erreichen.",
  },
  removed_reminder_pending: {
    title: "Deine Adresse ist gelöscht.",
    body: "Eine bereits geplante Erinnerung konnten wir nicht stoppen. Sie kann dich noch erreichen. Dein Eintrag in der Warteliste ist trotzdem gelöscht.",
  },
  // Deliberately the same answer for an unknown token and an already-deleted
  // row: from where the person stands those are one state, and "your link is
  // broken" would be both alarming and untrue.
  not_listed: {
    title: "Kein Eintrag zu diesem Link.",
    body: "Zu diesem Link finden wir keinen Eintrag in der Warteliste. Eine schon geplante oder versandte Erinnerung kann dich noch erreichen.",
  },
  unavailable: {
    title: "Das hat gerade nicht geklappt.",
    body: "Wir konnten die Abmeldung im Moment nicht ausführen. Bitte versuch es in ein paar Minuten noch einmal — dein Link bleibt gültig.",
  },
};

function Result({ status }: { status: string }) {
  const copy = RESULTS[status] ?? RESULTS.not_listed;

  return (
    <Meldung titel={copy.title} text={copy.body}>
      <TextLink href="/">Zurück zur Startseite</TextLink>
    </Meldung>
  );
}
