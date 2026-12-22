import type { Metadata } from "next";

import { BildKopf, TextLink } from "@/components/ui/bausteine";

export const metadata: Metadata = {
  title: "Seite nicht gefunden – evi",
  robots: { index: false },
};

export default function NichtGefunden() {
  return (
    <BildKopf bild="warm" className="pt-24 pb-30 lg:pt-40 lg:pb-[200px]">
      <h1 id="seite-titel" className="h1 max-w-[900px]">
        Diese Seite gibt es nicht.
      </h1>
      <p className="vorspann mt-5">
        Vielleicht hilft dir einer dieser Wege weiter.
      </p>
      <div className="mt-7 flex flex-col items-start gap-x-7 gap-y-1 md:flex-row">
        <TextLink href="/" className="text-white">
          Startseite
        </TextLink>
        <TextLink href="/so-funktioniert-evi" className="text-white">
          So funktioniert evi
        </TextLink>
        <TextLink href="/akute-hilfe" className="text-white">
          Akute Hilfe
        </TextLink>
      </div>
    </BildKopf>
  );
}
