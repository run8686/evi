import { LinkKopieren } from "@/components/produkt/link-kopieren";
import { TextLink } from "@/components/ui/bausteine";

const WEGE = [
  "Frag bei der Arbeit oder an deiner Hochschule nach, ob es evi dort schon gibt.",
  "Wenn nicht: Schick deinem Arbeitgeber den Link zu evi. Er kann uns direkt anfragen.",
];

/** Antwort für alle, die evi selbst nutzen möchten. Fragt keine Daten ab. */
export function FuerMich() {
  return (
    <div
      data-fuer-mich
      className="mt-7 animate-[v4fade_.2s_ease_both]"
    >
      <h2 className="h3">So kommst du an evi</h2>
      <p className="mt-2.5 leading-[1.55] text-gedaempft">
        evi bekommst du über deinen Arbeitgeber, deine Hochschule oder eine
        Partnerorganisation. Einzeln anmelden kannst du dich nicht. Gerade
        führen wir evi mit ersten Organisationen ein.
      </p>
      <ol className="mt-5 grid gap-3 leading-normal">
        {WEGE.map((weg, i) => (
          <li key={weg} className="flex gap-3">
            <span
              aria-hidden="true"
              className="inline-flex size-7 flex-none items-center justify-center rounded-full bg-lavendel text-sm font-bold text-aubergine"
            >
              {i + 1}
            </span>
            <span>{weg}</span>
          </li>
        ))}
      </ol>
      <div className="mt-6">
        <LinkKopieren />
      </div>
      <div className="mt-7 rounded-2xl bg-sand px-5 py-[18px] text-[15px] leading-[1.55]">
        <p>
          <strong>Du brauchst jetzt jemanden zum Reden?</strong> Die
          TelefonSeelsorge erreichst du rund um die Uhr und kostenlos unter{" "}
          <a href="tel:08001110111" className="link whitespace-nowrap">
            0800 111 0 111
          </a>
          . Bei Gefahr für dein Leben oder das von anderen: Notruf{" "}
          <a href="tel:112" className="link">
            112
          </a>
          .
        </p>
        <TextLink href="/akute-hilfe" className="mt-1 text-[15px]">
          Alle Hilfsangebote
        </TextLink>
      </div>
    </div>
  );
}
