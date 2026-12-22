const FUELLUNG = {
  weiss: "fill-white",
  creme: "fill-creme",
  sand: "fill-sand",
} as const;

export type Wellenfarbe = keyof typeof FUELLUNG;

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
 * Bewegte Wellen als Übergang zum Nachbarabschnitt; `farbe` ist dessen Fläche.
 * Reine Dekoration, steht bei reduzierter Bewegung still.
 */
export function Wellen({
  farbe,
  oben = false,
}: {
  farbe: Wellenfarbe;
  oben?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 -z-10 h-11 overflow-hidden lg:h-[88px] ${oben ? "-top-px rotate-180" : "-bottom-px"}`}
    >
      <Welle
        d="M0 60C200 0 400 0 600 60S1000 120 1200 60V170H0Z"
        className="animate-[welle_19s_linear_infinite] fill-[#c9a2f0]/35"
      />
      <Welle
        d="M0 90C200 150 400 150 600 90S1000 30 1200 90V170H0Z"
        className="animate-[welle_13s_linear_infinite_reverse] fill-[#ff9fb2]/35"
      />
      <Welle
        d="M0 125C200 90 400 90 600 125S1000 160 1200 125V171H0Z"
        className={`animate-[welle_23s_linear_infinite] ${FUELLUNG[farbe]}`}
      />
    </div>
  );
}
