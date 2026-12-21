import { Abschnitt, BildKopf } from "@/components/ui/bausteine";
import { seitenMetadaten } from "@/lib/seiten";

export const metadata = seitenMetadaten("/datenschutz");

/**
 * Nur die Gliederung aus dem Design. Die rechtlich geprüften Texte fehlen noch
 * und werden hier bewusst nicht erfunden.
 */
const KAPITEL = [
  "Verantwortliche Stelle",
  "Daten beim Besuch dieser Website",
  "Anfrageformular „Gespräch vereinbaren“",
  "Daten bei der Nutzung der evi-App",
  "Empfänger und Verarbeitung in der EU",
  "Speicherdauer",
  "Deine Rechte",
  "Beschwerde bei einer Aufsichtsbehörde",
];

export default function DatenschutzSeite() {
  return (
    <>
      <BildKopf bild="dunkel" className="py-14 lg:py-24">
        <h1 id="seite-titel" className="h1">
          Datenschutz
        </h1>
      </BildKopf>
      <Abschnitt breite="max-w-[760px]" className="pt-10 lg:pt-16">
        <nav aria-labelledby="inhalt-titel" className="karte px-7 py-6">
          <h2 id="inhalt-titel" className="h3">
            Inhalt
          </h2>
          <ol className="mt-3 list-decimal pl-[22px] text-aubergine">
            {KAPITEL.map((titel, i) => (
              <li key={titel}>
                <a
                  href={`#ds-${i}`}
                  className="inline-flex min-h-11 items-center underline"
                >
                  {titel}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        {KAPITEL.map((titel, i) => (
          <section key={titel} id={`ds-${i}`} className="pt-10">
            <h2 className="h2 text-2xl lg:text-[28px]">
              {i + 1}. {titel}
            </h2>
          </section>
        ))}
      </Abschnitt>
    </>
  );
}
