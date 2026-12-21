import Link from "next/link";

import { Anfrage } from "@/components/anfrage/anfrage";
import { BildKopf } from "@/components/ui/bausteine";
import { seitenMetadaten } from "@/lib/seiten";

export const metadata = seitenMetadaten("/kontakt");

const DANACH = [
  "Wir melden uns persönlich bei Ihnen.",
  "Wir vereinbaren ein Gespräch von etwa 30 Minuten.",
  "Wir zeigen Ihnen evi und besprechen, ob und wie eine Zusammenarbeit passt.",
];

export default function KontaktSeite() {
  return (
    <>
      <BildKopf bild="dunkel" className="pt-12 pb-14 lg:py-24">
        <h1 id="seite-titel" className="h1 max-w-[900px]">
          Gespräch vereinbaren
        </h1>
        <p className="vorspann mt-5 max-w-[680px]">
          Ob Einführung in Ihrem Unternehmen, Partnerschaft oder Forschung:
          Erzählen Sie uns kurz, worum es geht. Wir melden uns persönlich.
        </p>
      </BildKopf>

      <div className="bg-creme px-5 pt-10 pb-20 md:px-10 lg:px-[60px] lg:pt-20 lg:pb-32">
        <div className="mx-auto grid max-w-[1200px] items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,600px)] lg:gap-20">
          <section
            aria-labelledby="danach-titel"
            className="order-last lg:sticky lg:top-[120px] lg:order-none"
          >
            <h2 id="danach-titel" className="h3">
              Was danach passiert
            </h2>
            <ol className="mt-[18px] grid gap-3.5">
              {DANACH.map((schritt, i) => (
                <li
                  key={schritt}
                  className="flex gap-3.5 text-[17px] leading-normal"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex size-8 flex-none items-center justify-center rounded-full bg-lavendel text-[15px] font-bold text-aubergine"
                  >
                    {i + 1}
                  </span>
                  <span className="pt-1">{schritt}</span>
                </li>
              ))}
            </ol>
          </section>
          <div>
            <div className="karte px-5 py-6 lg:p-10">
              <Anfrage einstieg="unternehmen" />
            </div>
            <p className="mt-6 rounded-2xl bg-sand px-5 py-[18px] text-[15px] leading-[1.55]">
              Sie möchten evi selbst nutzen? Den Zugang bieten wir über
              Arbeitgeber und Partnerorganisationen an. Mehr dazu in den{" "}
              <Link href="/#faq-zugang" className="link">
                häufigen Fragen
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
