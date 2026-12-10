import { WaitlistForm } from "@/components/waitlist/waitlist-form";
import { ViewTracker } from "@/components/ui/view-tracker";
import { ANALYTICS_EVENTS } from "@/lib/analytics/events";

export function EarlyAccess() {
  return (
    <section
      id="early-access"
      className="evi-signup"
      aria-labelledby="early-access-titel"
    >
      <ViewTracker event={ANALYTICS_EVENTS.earlyAccessSectionView} />
      <div className="evi-section evi-signup-layout">
        <div>
          <p className="evi-eyebrow">Dein erster Schritt</p>
          <h2 id="early-access-titel">
            Ein bisschen mehr Klarheit.
            <br />
            Sei von Anfang an dabei.
          </h2>
          <p>
            Trag dich ein und erfahre, wenn du evi testen kannst. Wir laden
            schrittweise in kleine Testwellen ein.
          </p>
          <p className="evi-signup-free">
            Für dich kostenlos.
            <br />
            Heute und auch in Zukunft.
          </p>
          <p className="evi-signup-note">
            Eine E-Mail genügt. Kein Abo. Kein fester Starttermin.
            <br />
            Die Anmeldung ist eine Vormerkung, keine sofortige Freischaltung.
          </p>
        </div>
        <div className="evi-signup-form">
          <WaitlistForm />
          <p className="evi-signup-note">
            Danach bestätigst du deine E-Mail-Adresse. Abmelden ist jederzeit
            über den Link in unseren E-Mails möglich.
          </p>
        </div>
      </div>
    </section>
  );
}
