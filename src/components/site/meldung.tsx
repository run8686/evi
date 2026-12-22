import type { ReactNode } from "react";

import { Abschnitt } from "@/components/ui/bausteine";

/** Schlichte Seite für die Links aus bereits verschickten Wartelisten-Mails. */
export function Meldung({
  titel,
  text,
  children,
}: {
  titel: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <Abschnitt breite="max-w-[760px]">
      <h1 className="h1">{titel}</h1>
      <p className="lauftext mt-5 mb-8">{text}</p>
      {children}
    </Abschnitt>
  );
}
