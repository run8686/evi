import type { ReactNode } from "react";

import { Abschnitt, BildKopf } from "@/components/ui/bausteine";
import { COMPANY, SUPPORT_EMAIL } from "@/lib/constants";
import { seitenMetadaten } from "@/lib/seiten";

export const metadata = seitenMetadaten("/impressum");

function Eintrag({ titel, children }: { titel: string; children: ReactNode }) {
  return (
    <div className="border-t border-linie-stark py-5">
      <h2 className="h3">{titel}</h2>
      <p className="mt-1.5 text-[17px] leading-[1.6]">{children}</p>
    </div>
  );
}

export default function ImpressumSeite() {
  return (
    <>
      <BildKopf bild="dunkel" className="py-14 lg:py-24">
        <h1 id="seite-titel" className="h1">
          Impressum
        </h1>
      </BildKopf>
      <Abschnitt breite="max-w-[760px]" className="pt-10 lg:pt-16">
        <div className="border-b border-linie-stark">
          <Eintrag titel="Anbieter">
            {COMPANY.legalName}
            <br />
            {COMPANY.street}
            <br />
            {COMPANY.city}
          </Eintrag>
          <Eintrag titel="Kontakt">
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="link inline-flex min-h-11 items-center"
            >
              {SUPPORT_EMAIL}
            </a>
          </Eintrag>
          <Eintrag titel="Vertreten durch">
            die Geschäftsführer {COMPANY.geschaeftsfuehrer.join(" und ")}
          </Eintrag>
        </div>
      </Abschnitt>
    </>
  );
}
