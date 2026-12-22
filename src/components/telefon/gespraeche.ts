export type Zeile = { von: "du" | "evi"; text: string };

type Gespraech = {
  zeilen: readonly Zeile[];
  /** Karte „Dein nächster Schritt“ nach der letzten Nachricht. */
  schritt?: boolean;
  /** Hilfen zur Auswahl nach der letzten Nachricht. */
  hilfen?: boolean;
};

const du = (text: string): Zeile => ({ von: "du", text });
const evi = (text: string): Zeile => ({ von: "evi", text });

const FEIERABEND = [
  du("Ich komme abends einfach nicht runter. Im Kopf läuft die Arbeit weiter."),
  evi(
    "Das klingt anstrengend. Was läuft da meistens weiter – eher offene Aufgaben oder eher Situationen mit Menschen?",
  ),
  du("Eher Gespräche. Vor allem mit meinem Teamleiter."),
  evi(
    "Magst du mir von einem dieser Gespräche erzählen? Dann schauen wir zusammen, was daran so lange nachhallt.",
  ),
];

export const GESPRAECHE = {
  sit1: { zeilen: FEIERABEND, schritt: true },
  sit2: {
    zeilen: [
      du(
        "Meine beste Freundin zieht sich seit Wochen zurück. Ich mache mir Sorgen.",
      ),
      evi(
        "Gut, dass du das ernst nimmst. Was hast du in letzter Zeit konkret bemerkt?",
      ),
      du("Sie sagt Treffen ab und antwortet kaum noch."),
      evi(
        "Was in ihr vorgeht, können wir von außen nicht wissen. Aber wir können überlegen, wie du sie ansprechen kannst, ohne Druck zu machen. Magst du das?",
      ),
    ],
  },
  sit3: {
    hilfen: true,
    zeilen: [
      du(
        "Ich hatte ein Erstgespräch, aber der nächste freie Platz ist erst in ein paar Monaten.",
      ),
      evi(
        "Das ist eine lange Zeit. Was würde dir bis dahin am meisten helfen – Halt im Alltag oder jemand, mit dem du zwischendurch sprechen kannst?",
      ),
      du("Ehrlich gesagt beides."),
      evi(
        "Dann schauen wir uns beides an. Für Gespräche gibt es oft mehr Möglichkeiten, als man denkt. Soll ich dir zeigen, welche für dich infrage kommen?",
      ),
    ],
  },
  sit4: {
    zeilen: [
      du(
        "Der Streit von gestern geht mir nicht aus dem Kopf. Dabei war es eigentlich eine Kleinigkeit.",
      ),
      evi(
        "Manchmal treffen uns Kleinigkeiten, weil sie etwas Größeres berühren. Was genau ist dir hängen geblieben – ein Satz, ein Blick, ein Gefühl?",
      ),
      du("Dass er gesagt hat, auf mich sei kein Verlass."),
      evi(
        "Das klingt, als hätte es dich an einer empfindlichen Stelle getroffen. Kennst du dieses Gefühl auch aus anderen Situationen?",
      ),
    ],
  },
  sortieren: { zeilen: FEIERABEND },
} satisfies Record<string, Gespraech>;

export const SPRACHBEISPIEL = [
  du("Ich weiß gar nicht, wo ich anfangen soll …"),
  evi("Erzähl einfach, was dir gerade durch den Kopf geht."),
];

export type GespraechsBild = keyof typeof GESPRAECHE;
export type TelefonBild =
  | GespraechsBild
  | "sprechen"
  | "hilfe"
  | "merken"
  | "krise"
  | "privat";

export function gespraech(bild: GespraechsBild): Gespraech {
  return GESPRAECHE[bild];
}

export function istGespraech(bild: TelefonBild): bild is GespraechsBild {
  return Object.hasOwn(GESPRAECHE, bild);
}
