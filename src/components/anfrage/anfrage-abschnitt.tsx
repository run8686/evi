import type { ReactNode } from "react";

import { Abschnitt } from "@/components/ui/bausteine";
import type { Einstieg } from "@/lib/anfrage/felder";
import { Anfrage } from "./anfrage";

export function AnfrageAbschnitt({
  einstieg,
  titel,
  text,
  children,
}: {
  einstieg: Einstieg;
  titel: string;
  text: string;
  children?: ReactNode;
}) {
  return (
    <Abschnitt id="anfrage" titelId="anfrage-titel" flaeche="sand">
      <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,600px)] lg:gap-20">
        <div className="lg:sticky lg:top-[120px]">
          <h2 id="anfrage-titel" className="h2">
            {titel}
          </h2>
          <p className="lauftext mt-4">{text}</p>
        </div>
        <div>
          <div className="karte px-5 py-6 lg:p-10">
            <Anfrage einstieg={einstieg} />
          </div>
          {children}
        </div>
      </div>
    </Abschnitt>
  );
}
