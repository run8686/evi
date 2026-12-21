"use client";

import { KnopfLink } from "@/components/ui/bausteine";

/** Meldet dem Formular auf derselben Seite, dass es um Datenschutz geht. */
export const DATENSCHUTZ_EREIGNIS = "evi:anliegen-datenschutz";

export function DatenschutzKnopf() {
  return (
    <span
      className="contents"
      onClick={() => window.dispatchEvent(new Event(DATENSCHUTZ_EREIGNIS))}
    >
      <KnopfLink href="#anfrage" art="p">
        Fragen zu Datenschutz klären
      </KnopfLink>
    </span>
  );
}
