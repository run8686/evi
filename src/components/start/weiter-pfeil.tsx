"use client";

import { useSyncExternalStore } from "react";

import { Icon } from "@/components/ui/icons";

function beiScroll(melden: () => void) {
  window.addEventListener("scroll", melden, { passive: true });
  return () => window.removeEventListener("scroll", melden);
}

/** Lädt unten im Startbild zum Weiterscrollen ein und verschwindet dabei. */
export function WeiterPfeil({ ziel }: { ziel: string }) {
  const ganzOben = useSyncExternalStore(
    beiScroll,
    () => window.scrollY < 40,
    () => true,
  );

  return (
    <a
      href={`#${ziel}`}
      className={`absolute bottom-3 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-[15px] font-semibold whitespace-nowrap text-aubergine transition-[opacity,visibility] duration-300 [text-shadow:0_0_4px_#fff,0_0_12px_#fff,0_0_20px_#fff] ${ganzOben ? "" : "invisible opacity-0"}`}
    >
      evi kennenlernen
      <Icon
        name="pfeil"
        size={22}
        className="rotate-90 drop-shadow-[0_0_4px_#fff]"
      />
    </a>
  );
}
