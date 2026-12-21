import { Abschnitt, TextLink } from "@/components/ui/bausteine";
import { PlusMinus } from "@/components/ui/icons";

const GRUPPEN = [
  {
    farbe: "dunkel bg-aubergine text-white",
    dunkel: true,
    dachzeile: "Für dich selbst",
    titel: "Wenn dich etwas umtreibt.",
    text: "Entscheidungen, Konflikte, Stress oder deine eigenen Reaktionen: evi hilft dir, sie zu sortieren – geführt, in deinem Tempo, ohne Gegenüber, das dich bewertet. Privat wie im Job.",
    beispiele: [
      ["Entscheidungen", "„Soll ich den Job wechseln – oder bleiben?“"],
      ["Konflikte", "„Der Streit von gestern lässt mich nicht los.“"],
      ["Eigene Reaktionen", "„Warum hat mich das so getroffen?“"],
    ],
  },
  {
    farbe: "bg-lavendel",
    dunkel: false,
    dachzeile: "Um andere zu verstehen",
    titel: "Wenn dich jemand anderes beschäftigt.",
    text: "Aus Sorge oder weil du Verantwortung trägst: evi hilft dir, Verhalten und Entscheidungen anderer einzuordnen.",
    beispiele: [
      [
        "Als Führungskraft",
        "„Was ist mit meinem Mitarbeiter los – und wie spreche ich es an?“",
      ],
      [
        "Mit Chef:in und Kolleg:innen",
        "„Warum hat meine Chefin so entschieden?“",
      ],
      [
        "Partnerschaft und Freundschaft",
        "„Warum zieht er sich gerade so zurück?“",
      ],
      [
        "Eltern und Kinder",
        "„Seit Papa Hilfe braucht, streiten wir nur noch.“",
      ],
    ],
    hinweis: "evi hilft beim Einordnen – ohne Ferndiagnosen über andere.",
  },
  {
    farbe: "bg-himmel",
    dunkel: false,
    dachzeile: "Wann evi da ist",
    titel: "Wenn du jetzt reden willst.",
    text: "Manchmal ist gerade niemand erreichbar – oder du möchtest erst für dich sortieren, bevor du mit einem Menschen sprichst.",
    beispiele: [
      [
        "Nachts und am Wochenende",
        "Wenn die Gedanken kreisen und niemand mehr wach ist.",
      ],
      ["Für dich allein", "Wenn du dich ohne Gegenüber gerade wohler fühlst."],
      [
        "Beim Warten auf einen Therapieplatz",
        "Die Zeit bis dahin bewusster gestalten.",
      ],
      [
        "Rund um Gespräche mit Fachleuten",
        "Vorbereiten, festhalten, nachklingen lassen.",
      ],
    ],
  },
];

export function FuerWen() {
  return (
    <Abschnitt id="fuer-wen" titelId="wen-titel" flaeche="weiss">
      <span className="dachzeile lg:text-center">Für wen ist evi</span>
      <h2
        id="wen-titel"
        className="h2 mt-3 lg:mx-auto lg:max-w-[820px] lg:text-center"
      >
        Für dich. Für die Menschen um dich. Und für die Momente dazwischen.
      </h2>
      <ul className="mt-12 grid items-start gap-5 lg:grid-cols-3">
        {GRUPPEN.map((g) => {
          const linie = g.dunkel ? "border-white/20" : "border-[#2A005126]";
          const leise = g.dunkel ? "text-white/85" : "text-gedaempft";
          return (
            <li
              key={g.titel}
              className={`flex flex-col rounded-karte px-[22px] py-[26px] lg:p-8 ${g.farbe}`}
            >
              <span className={`dachzeile ${g.dunkel ? "text-white/70" : ""}`}>
                {g.dachzeile}
              </span>
              <h3 className="h3 mt-3">{g.titel}</h3>
              <p className={`mt-2.5 leading-[1.55] ${leise}`}>{g.text}</p>
              <details className="akkordeon mt-5">
                <summary
                  className={`min-h-12 gap-3 border-t pt-2 text-sm font-bold tracking-[.06em] uppercase ${linie}`}
                >
                  Beispiele ansehen
                  <PlusMinus />
                </summary>
                <ul className="mt-2">
                  {g.beispiele.map(([thema, text]) => (
                    <li key={thema} className={`border-t py-3 ${linie}`}>
                      <span
                        className={`block text-[13px] font-semibold ${leise}`}
                      >
                        {thema}
                      </span>
                      <span className="mt-0.5 block text-[15px] leading-[1.45]">
                        {text}
                      </span>
                    </li>
                  ))}
                </ul>
              </details>
              {g.hinweis ? (
                <p className={`mt-3.5 text-sm leading-[1.45] ${leise}`}>
                  {g.hinweis}
                </p>
              ) : null}
            </li>
          );
        })}
      </ul>
      <div className="mt-7 text-center">
        <TextLink href="/so-funktioniert-evi">So funktioniert evi</TextLink>
      </div>
    </Abschnitt>
  );
}
