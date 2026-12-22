/** [links %, oben %, Größe px, Dauer s, Versatz s] */
const STERNE = [
  [6, 12, 14, 3.6, 0],
  [13, 27, 9, 4.4, 1.3],
  [21, 7, 10, 5.1, 2.1],
  [30, 37, 8, 3.9, 0.7],
  [44, 11, 9, 4.7, 3.0],
  [57, 5, 11, 4.1, 1.8],
  [69, 34, 9, 5.4, 0.4],
  [77, 14, 15, 3.8, 2.4],
  [86, 40, 8, 4.9, 1.1],
  [93, 24, 13, 4.3, 3.3],
] as const;

/** [links %, oben %, Dauer s, Versatz s] */
const SCHNUPPEN = [
  [72, 10, 9, 1.5],
  [28, 6, 14, 6],
  [94, 26, 19, 11],
] as const;

/**
 * Funkelnde Sterne und Sternschnuppen über dem Himmel des Startbilds. Reine
 * Dekoration: Bei reduzierter Bewegung stehen die Sterne still, und die
 * Sternschnuppen bleiben unsichtbar.
 */
export function Sterne() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {STERNE.map(([links, oben, groesse, dauer, versatz]) => (
        <span
          key={`${links}-${oben}`}
          className="absolute animate-[funkeln_ease-in-out_infinite] bg-white [clip-path:polygon(50%_0,58%_42%,100%_50%,58%_58%,50%_100%,42%_58%,0_50%,42%_42%)]"
          style={{
            left: `${links}%`,
            top: `${oben}%`,
            width: groesse,
            height: groesse,
            animationDuration: `${dauer}s`,
            animationDelay: `${versatz}s`,
          }}
        />
      ))}
      {SCHNUPPEN.map(([links, oben, dauer, versatz]) => (
        <span
          key={`${links}-${oben}`}
          className="absolute h-[2px] w-[110px] animate-[schnuppe_linear_infinite] rounded-full bg-[linear-gradient(90deg,#fff,#ffffff00)] opacity-0"
          style={{
            left: `${links}%`,
            top: `${oben}%`,
            animationDuration: `${dauer}s`,
            animationDelay: `${versatz}s`,
          }}
        />
      ))}
    </div>
  );
}
