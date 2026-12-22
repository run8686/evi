import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { KnopfLink } from "@/components/ui/bausteine";
import { COMPANY, SUPPORT_EMAIL } from "@/lib/constants";

const EINTRAG =
  "inline-flex min-h-11 items-center lg:min-h-9 pointer-coarse:min-h-11";
const LINK = `${EINTRAG} hover:underline hover:underline-offset-4`;
const NUMMER = "font-bold text-white underline underline-offset-4";

function Spalte({
  titel,
  children,
}: {
  titel: string;
  children: ReactNode;
}) {
  return (
    <nav aria-label={titel}>
      <h2 className="dachzeile text-white/70">{titel}</h2>
      <ul className="mt-3.5 grid gap-0.5 text-[15px]">{children}</ul>
    </nav>
  );
}

function Eintrag({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li>
      <Link href={href} className={LINK}>
        {children}
      </Link>
    </li>
  );
}

export function Fusszeile() {
  return (
    <footer className="dunkel bg-aubergine text-white">
      <div className="mx-auto max-w-[1344px] px-5 pt-16 md:px-10 lg:grid lg:grid-cols-[1.5fr_repeat(4,minmax(0,1fr))] lg:gap-8 lg:px-12 lg:pt-24 xl:gap-12">
        <div>
          <Image
            src="/bilder/evi-logo-weiss.png"
            alt="evi"
            width={146}
            height={110}
            className="h-auto w-[88px]"
          />
          <p className="mt-6 max-w-[380px] leading-[1.6] text-white/85">
            evi ist ein KI-Begleiter für mentale Gesundheit. evi ersetzt keine
            Therapie, Diagnose oder ärztliche Behandlung und ist kein
            Krisendienst. Für Erwachsene ab 18 Jahren.
          </p>
        </div>
        <div className="mt-11 grid grid-cols-2 gap-x-5 gap-y-9 lg:contents">
          <Spalte titel="evi">
            <Eintrag href="/so-funktioniert-evi">So funktioniert evi</Eintrag>
            <Eintrag href="/vertrauen">Vertrauen und Sicherheit</Eintrag>
            <Eintrag href="/ueber-uns">Über uns</Eintrag>
          </Spalte>
          <Spalte titel="Zusammenarbeit">
            <Eintrag href="/unternehmen">Für Unternehmen</Eintrag>
            <Eintrag href="/partner">Für Partner</Eintrag>
            <li>
              {/* Kein next/link: Nur so meldet der Browser auf der Partnerseite
                  den Sprung, der den Reiter „Forschung“ öffnet. */}
              <a href="/partner#forschung" className={LINK}>
                Forschung und Evaluation
              </a>
            </li>
            <Eintrag href="/kontakt">Frühen Zugang sichern</Eintrag>
          </Spalte>
          <Spalte titel="Kontakt">
            <li>
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="inline-flex min-h-8 items-center hover:underline hover:underline-offset-4"
              >
                {SUPPORT_EMAIL}
              </a>
            </li>
            <li className="leading-normal text-white/85">
              {COMPANY.street}
              <br />
              {COMPANY.city}
            </li>
          </Spalte>
          <Spalte titel="Hilfe">
            <Eintrag href="/akute-hilfe">Akute Hilfe</Eintrag>
            <Eintrag href="/impressum">Impressum</Eintrag>
            <Eintrag href="/datenschutz">Datenschutz</Eintrag>
          </Spalte>
        </div>
      </div>

      <div className="mx-auto mt-11 max-w-[1344px] px-4 md:px-10 lg:mt-16 lg:px-12">
        <aside
          id="akuthilfe"
          aria-label="Akute Hilfe"
          className="flex flex-col items-start gap-4 rounded-karte border border-white/20 bg-white/8 px-5 py-[22px] lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:px-7 lg:py-6"
        >
          <p className="leading-[1.6] text-white/90">
            <strong className="text-white">Es ist gerade akut?</strong> evi ist
            kein Krisendienst. Bei unmittelbarer Gefahr:{" "}
            <a href="tel:112" className={NUMMER}>
              112
            </a>
            . TelefonSeelsorge, kostenlos und rund um die Uhr:{" "}
            <a href="tel:08001110111" className={NUMMER}>
              0800 111 0 111
            </a>
            .
          </p>
          <KnopfLink
            href="/akute-hilfe"
            art="w"
            className="w-auto flex-none px-[22px] text-[15px]"
          >
            Alle Hilfsangebote
          </KnopfLink>
        </aside>
      </div>

      <div className="mt-10 border-t border-white/14 lg:mt-14">
        <div className="mx-auto flex max-w-[1344px] flex-wrap items-center gap-x-6 px-5 pt-3 pb-5 text-sm text-white/70 md:px-10 lg:px-12">
          <p className="w-full py-2 lg:w-auto">
            © 2026 {COMPANY.legalName} · Berlin
          </p>
          <Link href="/impressum" className={LINK}>
            Impressum
          </Link>
          <Link href="/datenschutz" className={LINK}>
            Datenschutz
          </Link>
          <Link href="/llm-info" className={LINK}>
            Infos für KI-Systeme
          </Link>
        </div>
      </div>
    </footer>
  );
}
