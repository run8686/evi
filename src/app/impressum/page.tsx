import type { Metadata } from "next";

import { PageShell, Prose } from "@/components/layout/page-shell";
import { COMPANY, SUPPORT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Angaben gemäß § 5 DDG.",
  robots: { index: false, follow: true },
};

/**
 * Company details as provided by the founders (September 2026). The GmbH is
 * still being founded: once it is registered, add Registergericht,
 * Registernummer and — if issued — the USt-IdNr., and drop the "i. G.".
 */
export default function ImpressumPage() {
  return (
    <PageShell title="Impressum">
      <Prose heading="Angaben gemäß § 5 DDG">
        <p>
          <strong>evi health</strong> ist ein Produkt der
        </p>
        <p>
          <strong>{COMPANY.legalName}</strong> (in Gründung)
          <br />
          {COMPANY.street}
          <br />
          {COMPANY.city}
          <br />
          Deutschland
        </p>
      </Prose>

      <Prose heading="Vertreten durch">
        <p>Youssef Ayad, Tung Dao und Arun Meyappan (Geschäftsführer)</p>
      </Prose>

      <Prose heading="Kontakt">
        <p>
          E-Mail: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
        </p>
      </Prose>

      <Prose heading="Registereintrag">
        <p>
          Die Gesellschaft befindet sich in Gründung. Die Eintragung in das
          Handelsregister ist noch nicht erfolgt; Registergericht und
          Registernummer werden nach der Eintragung ergänzt.
        </p>
      </Prose>

      <Prose heading="Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV">
        <p>
          Arun Meyappan, {COMPANY.street}, {COMPANY.city}
        </p>
      </Prose>

      <Prose heading="Verbraucherstreitbeilegung">
        <p>
          Wir sind nicht bereit und nicht verpflichtet, an
          Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle
          teilzunehmen.
        </p>
      </Prose>

      <Prose heading="Hinweis">
        <p>
          evi ist ein Angebot zur Orientierung und ersetzt keine
          Psychotherapie, keine medizinische Behandlung und keinen Krisendienst.
          evi stellt keine Diagnosen. Bei unmittelbarer Gefahr wähle bitte den
          Notruf <a href="tel:112">112</a> oder schau unter{" "}
          <a href="/akute-hilfe">Akute Hilfe</a>.
        </p>
      </Prose>

      <Prose heading="Haftung für Inhalte und Links">
        <p>
          Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach
          den allgemeinen Gesetzen verantwortlich. Für Inhalte externer Websites,
          auf die wir verlinken, ist der jeweilige Anbieter verantwortlich. Wenn
          wir von Rechtsverletzungen erfahren, entfernen wir betroffene Inhalte
          oder Links umgehend.
        </p>
      </Prose>
    </PageShell>
  );
}
