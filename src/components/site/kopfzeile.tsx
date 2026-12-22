"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useSyncExternalStore } from "react";

import { Icon } from "@/components/ui/icons";

const MENUE = [
  { href: "/so-funktioniert-evi", label: "So funktioniert evi" },
  { href: "/unternehmen", label: "Für Unternehmen" },
  { href: "/partner", label: "Für Partner" },
  { href: "/vertrauen", label: "Vertrauen" },
  { href: "/ueber-uns", label: "Über uns" },
] as const;

const SYMBOLKNOPF = "inline-flex size-11 items-center justify-center";

function beiScroll(melden: () => void) {
  window.addEventListener("scroll", melden, { passive: true });
  return () => window.removeEventListener("scroll", melden);
}

export function Kopfzeile() {
  const pfad = usePathname();
  const blatt = useRef<HTMLDialogElement>(null);
  const ganzOben = useSyncExternalStore(
    beiScroll,
    () => window.scrollY < 8,
    () => true,
  );
  // Auf der Startseite liegt die Leiste ganz oben durchsichtig über dem Bild.
  const durchsichtig = pfad === "/" && ganzOben;

  // Wird das Fenster breit, während das Menü offen ist, muss der Dialog zu:
  // Sonst bliebe die Seite dahinter gesperrt, ohne dass etwas zu sehen ist.
  useEffect(() => {
    const breit = window.matchMedia("(width >= 64rem)");
    const schliessen = () => {
      if (breit.matches) blatt.current?.close();
    };
    breit.addEventListener("change", schliessen);
    return () => breit.removeEventListener("change", schliessen);
  }, []);

  const zu = () => blatt.current?.close();
  const aktuell = (href: string) => (pfad === href ? "page" : undefined);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${durchsichtig ? "border-transparent" : "border-linie bg-creme"}`}
    >
      <div
        className={`${durchsichtig ? "dunkel schein text-white" : ""} flex h-16 items-center justify-between pr-2 pl-4 lg:grid lg:h-20 lg:grid-cols-[auto_1fr_auto] lg:gap-5 lg:px-6 xl:gap-8 xl:px-12`}
      >
        <Link
          href="/"
          aria-label="evi – zur Startseite"
          className="inline-flex min-h-11 items-center"
        >
          {/* Beide Fassungen vorab laden, sonst fehlt das Logo beim Wechsel kurz. */}
          {pfad === "/" ? (
            <Image
              src="/bilder/evi-logo-hell.png"
              alt=""
              width={480}
              height={217}
              sizes="107px"
              loading="eager"
              className={`h-10 w-auto lg:h-12 ${durchsichtig ? "" : "hidden"}`}
            />
          ) : null}
          <Image
            src="/bilder/evi-logo.png"
            alt=""
            width={480}
            height={217}
            sizes="107px"
            loading="eager"
            className={`h-10 w-auto lg:h-12 ${durchsichtig ? "hidden" : ""}`}
          />
        </Link>

        <nav
          aria-label="Hauptnavigation"
          className="hidden justify-center gap-4 text-sm font-medium lg:flex xl:gap-7 xl:text-[15px]"
        >
          {MENUE.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={aktuell(href)}
              className={`inline-flex min-h-11 items-center border-b-2 border-transparent whitespace-nowrap aria-[current=page]:border-aubergine ${durchsichtig ? "hover:border-white" : "hover:text-aubergine"}`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 lg:gap-4 xl:gap-5">
          {/* Eigene Hülle: .btn setzt selbst ein display. */}
          <div className="hidden lg:block">
            <Link
              href="/kontakt"
              className={`btn ${durchsichtig ? "border-white hover:bg-white hover:text-aubergine" : "btn-p"} gap-2 px-4 text-sm whitespace-nowrap xl:px-[22px] xl:text-[15px]`}
            >
              Frühen Zugang sichern
              <Icon name="pfeil" size={16} />
            </Link>
          </div>
          <Link
            href="/akute-hilfe"
            className={`${durchsichtig ? "" : "text-aubergine"} inline-flex min-h-11 items-center gap-1.5 px-2 text-[15px] font-semibold whitespace-nowrap lg:gap-2 lg:px-0 lg:text-sm xl:text-[15px]`}
          >
            <Icon name="herz" strich={1.8} />
            Akute Hilfe
          </Link>
          <button
            type="button"
            aria-label="Menü öffnen"
            aria-haspopup="dialog"
            onClick={() => blatt.current?.showModal()}
            className={`${SYMBOLKNOPF} ${durchsichtig ? "" : "text-aubergine"} lg:hidden`}
          >
            <Icon name="menue" size={26} strich={1.8} />
          </button>
        </div>
      </div>

      {/* <dialog> bringt Fokusfalle, Escape und Fokus-Rückgabe mit. */}
      <dialog
        ref={blatt}
        aria-label="Menü"
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-auto bg-creme text-tinte"
      >
        <div className="flex min-h-full flex-col px-5 pt-3 pb-7">
          <div className="flex items-center justify-between">
            <Image
              src="/bilder/evi-logo.png"
              alt="evi"
              width={480}
              height={217}
              sizes="107px"
              className="h-10 w-auto"
            />
            <button
              type="button"
              aria-label="Menü schließen"
              onClick={zu}
              className={`${SYMBOLKNOPF} text-aubergine`}
            >
              <Icon name="schliessen" size={26} strich={1.8} />
            </button>
          </div>
          <nav aria-label="Hauptnavigation" className="mt-6">
            <ul>
              {MENUE.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={zu}
                    aria-current={aktuell(href)}
                    className="flex min-h-14 items-center border-b border-linie-stark text-2xl font-medium"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link href="/kontakt" onClick={zu} className="btn btn-p mt-8">
            Frühen Zugang sichern
            <Icon name="pfeil" />
          </Link>
          <p className="mt-auto pt-8 text-[15px] leading-[1.55] text-gedaempft">
            <strong className="text-tinte">Akut in Gefahr?</strong> Notruf{" "}
            <a href="tel:112" className="link font-bold">
              112
            </a>{" "}
            · TelefonSeelsorge{" "}
            <a href="tel:08001110111" className="link font-bold">
              0800 111 0 111
            </a>
          </p>
        </div>
      </dialog>
    </header>
  );
}
