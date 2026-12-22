import Image from "next/image";

const ANSTRICH = "absolute inset-x-0 bottom-0 h-[130px] overflow-hidden lg:h-[170px]";

/** Zwei gleiche Wellen nebeneinander: Bei halber Breite beginnt es von vorn. */
function Welle({ d, className }: { d: string; className: string }) {
  return (
    <svg
      viewBox="0 0 2400 170"
      preserveAspectRatio="none"
      className={`absolute bottom-0 left-0 h-full w-[200%] ${className}`}
    >
      <path d={d} />
      <path d={d} transform="translate(1200)" />
    </svg>
  );
}

/**
 * Farbfläche hinter dem Telefon: läuft von oben herein und endet in Wellen auf
 * halber Höhe des Telefons. Reine Dekoration, steht bei reduzierter Bewegung still.
 */
export function Farbwellen() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-x-5 -top-8 -z-10 h-[460px] overflow-hidden md:-inset-x-10 lg:-top-32 lg:right-[calc((min(100vw,1320px)-100vw)/2-60px)] lg:-left-44 lg:h-[570px] [mask-image:linear-gradient(0deg,transparent_2px,#000_6px)] lg:[mask-image:linear-gradient(90deg,transparent_2px,#000_12px),linear-gradient(0deg,transparent_2px,#000_6px)] lg:[mask-composite:intersect]"
    >
      <div className="absolute -inset-[18%] animate-[farbe_16s_ease-in-out_infinite_alternate]">
        <Image
          src="/bilder/hintergrund-warm.webp"
          alt=""
          fill
          sizes="(width >= 64rem) 70vw, 140vw"
          className="object-cover object-[22%_50%]"
        />
      </div>
      <div className="absolute top-[8%] left-[20%] size-[300px] animate-[farbe_11s_ease-in-out_infinite_alternate-reverse] rounded-full bg-[radial-gradient(closest-side,#ffb27a_0%,#ffb27a00_100%)] opacity-70" />
      <div className={ANSTRICH}>
        <Welle
          d="M0 60C200 0 400 0 600 60S1000 120 1200 60V170H0Z"
          className="animate-[welle_19s_linear_infinite] fill-white/25"
        />
        <Welle
          d="M0 90C200 150 400 150 600 90S1000 30 1200 90V170H0Z"
          className="animate-[welle_13s_linear_infinite_reverse] fill-[#eae7fa]/45"
        />
        <Welle
          d="M0 125C200 90 400 90 600 125S1000 160 1200 125V171H0Z"
          className="animate-[welle_23s_linear_infinite] fill-sand"
        />
      </div>
      {/* Weicher Übergang zum Textblock bzw. zum Abschnitt darüber. */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--color-sand)_0%,transparent_16%)] lg:bg-[radial-gradient(82%_150%_at_78%_0%,transparent_58%,var(--color-sand)_94%)]" />
    </div>
  );
}
