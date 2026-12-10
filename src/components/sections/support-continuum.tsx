"use client";

import { useState } from "react";
import Link from "next/link";

const PROBLEMS = [
  {
    title: "„Dann red doch einfach mit deinen Freunden.“",
    body: "Genau das ist das Ziel. Nur: Um etwas zu erzählen, muss man erst wissen, was man erzählen will. Ungeordnete Gedanken sind schwer zu teilen – und dann sagt man lieber gar nichts.",
  },
  {
    title: "Manchmal ist gerade niemand da – oder genau die falsche Person.",
    body: "Nachts um drei. Neu in der Stadt. Alle selbst belastet. Oder es geht ausgerechnet um den Menschen, mit dem du sonst darüber reden würdest.",
  },
  {
    title: "Es reicht nicht für einen Termin, geht aber auch nicht weg.",
    body: "Für dieses Dazwischen gibt es kaum ein Angebot – und im Freundeskreis weiß meist niemand, welche Art von Hilfe zu welcher Situation passt.",
  },
  {
    title: "Und man müsste jedes Mal wieder von vorne anfangen.",
    body: "Die ganze Vorgeschichte noch einmal erzählen kostet Kraft. Für viele ist das der Grund, es gar nicht erst zu tun.",
  },
] as const;

/** Product capabilities, described by what they do for the reader. */
const CAPABILITIES = [
  {
    title: "Nicht jedes Mal von vorn",
    body: "Mit deiner ausdrücklichen Einwilligung soll evi wiederkehrende Themen, wichtige Menschen und deine Ziele über Gespräche hinweg berücksichtigen.",
  },
  {
    title: "Du siehst, was evi sich merkt",
    body: "Ein Erinnerungstagebuch soll offenlegen, was langfristig gespeichert ist – einzeln ansehbar, korrigierbar und löschbar. Kein unsichtbares Profil.",
  },
  {
    title: "Am Ende steht das Wesentliche",
    body: "Nach längeren Gesprächen soll evi zusammenfassen: worum es ging, was wichtig war und was du als Nächstes tun möchtest.",
  },
  {
    title: "Getrennte Gespräche – oder ohne persönliches Gedächtnis",
    body: "Studium, Familie und Beziehung sollen getrennte Chats bleiben können. In evi Inkognito soll ein Gespräch ganz ohne persönliches Gedächtnis laufen.",
  },
] as const;

const GUIDE_TASKS = [
  "zuhören, wenn du mit einem echten Menschen reden möchtest",
  "gemeinsam Gedanken und Situationen sortieren",
  "Orientierung geben und bei einem sinnvollen nächsten Schritt helfen",
  "eigene relevante Lebenserfahrung verantwortungsvoll einbringen",
  "erkennen, wann die eigene Rolle endet und andere Unterstützung sinnvoller ist",
] as const;

const GUIDE_GROUPS = [
  {
    name: "Fachlich qualifizierte Guides",
    body: "Menschen mit psychosozialem, psychologischem oder verwandtem fachlichem Hintergrund.",
  },
  {
    name: "Geschulte Support Guides",
    body: "Sorgfältig ausgewählte Menschen, die speziell für ihre begrenzte Rolle bei evi ausgebildet werden.",
  },
  {
    name: "Experience Guides",
    body: "Menschen, die selbst eine schwierige Phase erlebt haben, heute ausreichend stabil sind und ihre Erfahrung reflektiert einbringen.",
  },
] as const;

const HANDOVER = [
  {
    title: "Du sagst Bescheid – oder evi fragt vorsichtig nach",
    body: "Du kannst jederzeit sagen, dass du mit einem Menschen sprechen möchtest. evi soll ein Gespräch auch von sich aus anbieten dürfen, ohne zu drängen.",
  },
  {
    title: "evi schlägt eine passende Person vor",
    body: "Kein offener Marktplatz: Anliegen, Sprache, Erfahrung, fachlicher Hintergrund, deine Präferenz und die tatsächliche Verfügbarkeit sollen zusammenkommen. Du siehst echten Namen und Profil – und kannst ablehnen oder wechseln.",
  },
  {
    title: "Du entscheidest, was die Person erfährt",
    body: "evi soll mit deiner ausdrücklichen Zustimmung eine kurze Zusammenfassung vorbereiten: das, worüber du sprechen möchtest. Ein Guide bekommt nicht automatisch deinen Chat und nicht dein Gedächtnis.",
  },
] as const;

const GUIDES_ARE_NOT = [
  "kein Therapeut",
  "kein Arzt",
  "keine Krisenhotline",
  "kein Freund auf Abruf",
  "keine Rund-um-die-Uhr-Betreuung",
] as const;

type Way = {
  /** Anchor target, so a pyramid step can jump straight here. */
  slug: string;
  /** Position in the pyramid, 1 = base. Drives the small level mark only. */
  level: 1 | 2 | 3 | 4;
  eyebrow: string;
  title: string;
  body: string;
  /** Recognisable first-person situations. Never diagnoses, never labels. */
  situations: readonly string[];
  steps: readonly string[];
  outcome: string;
  limit: string;
};

const WAYS: Record<"a" | "b" | "c", Way> = {
  a: {
    slug: "weg-reden",
    level: 1,
    eyebrow: "Mit evi reden",
    title: "Du musst noch nicht wissen, was los ist.",
    body: "Du fängst dort an, wo du gerade bist – mit einem Gedanken, einem Gefühl, einem Konflikt, einer Entscheidung oder einer Sorge um jemanden. evi hört zu, fragt nach, hilft beim Sortieren und findet mit dir heraus, was als Nächstes hilfreich ist.",
    situations: [
      "Ich drehe mich seit Tagen um dieselbe Sache im Kopf.",
      "Mir ist gerade alles zu viel und ich kann nicht sagen, warum.",
      "Nach dem Streit gestern weiß ich nicht, ob ich überreagiert habe.",
      "Ich muss mich entscheiden und komme allein nicht weiter.",
    ],
    steps: [
      "In eigenen Worten erzählen",
      "Gedanken, Gefühle und Beobachtungen sortieren",
      "Perspektiven und nächsten Schritt finden",
    ],
    outcome:
      "Dass du benennen kannst, worum es eigentlich geht, was davon Beobachtung und was Vermutung ist – und was du als Nächstes tun möchtest. Manchmal ist dieser nächste Schritt ein Gespräch mit einem Menschen: nur eben eines, in dem du sagen kannst, worum es geht.",
    limit:
      "Du brauchst vorher keine Diagnose und keine fertige Erklärung für dein Anliegen. Und du sollst hier nicht möglichst lange bleiben.",
  },
  b: {
    slug: "weg-menschen",
    level: 2,
    eyebrow: "Menschen einbeziehen",
    title:
      "Manches braucht keinen weiteren Algorithmus, sondern einen Menschen.",
    body: "evi stärkt echte Beziehungen, statt sie zu ersetzen. Oft ist der beste nächste Schritt ein Gespräch mit einer Freundin, einem Partner, einem Familienmitglied oder einer anderen Vertrauensperson – und evi hilft dir zu klären, was du brauchst und wie du anfangen möchtest.",
    situations: [
      "Ich würde es meiner Schwester sagen, aber sie soll sich nicht sofort Sorgen machen.",
      "Ich weiß nicht, wie ich anfangen soll, ohne dass es gleich ein großes Gespräch wird.",
      "Ich will nicht, dass es klingt, als würde ich mich beschweren.",
    ],
    steps: [
      "Klären, was du brauchst",
      "Überlegen, mit wem du sprechen möchtest",
      "Das Gespräch vorbereiten",
    ],
    outcome:
      "Dass du weißt, was du dir von dem Gespräch erhoffst, wen du fragen möchtest und mit welchem Satz du anfangen kannst. Das Gespräch selbst führst du – nicht evi.",
    limit:
      "Dieser Weg ist keine spätere Stufe und kein Trostpreis. Für die meisten Situationen ist ein Mensch das Beste, was es gibt – evi macht dir den Weg dorthin leichter, nicht länger.",
  },
  c: {
    slug: "weg-professionell",
    level: 3,
    eyebrow: "Professionelle Unterstützung",
    title: "Wenn fachliche Unterstützung sinnvoll wird.",
    body: "Wenn dich etwas stärker oder länger belastet, dich deutlich einschränkt – oder du einfach eine fachliche Einschätzung möchtest – hilft dir evi, passende Beratungs-, ärztliche oder psychotherapeutische Unterstützung zu finden und Gespräche vorzubereiten.",
    situations: [
      "Das geht jetzt seit Monaten so und wird nicht besser.",
      "Ich bekomme mein Studium und meinen Alltag gerade nicht mehr hin.",
      "Ich möchte einmal hören, wie jemand das einschätzt, der sich damit auskennt.",
      "Ich habe einen Termin und weiß nicht, wie ich dort anfangen soll.",
    ],
    steps: [
      "Anliegen in Worte fassen",
      "Passende Anlaufstelle finden",
      "Kontakt oder Termin vorbereiten",
    ],
    outcome:
      "Dass du dein Anliegen in zwei, drei Sätzen sagen kannst, weißt, welche Art von Stelle dazu passt, und einen vorbereiteten ersten Kontakt hast – Anruf, E-Mail oder Terminanfrage.",
    limit:
      "evi stellt keine Diagnose und entscheidet nicht, ob eine Behandlung nötig ist. Das beurteilen qualifizierte Fachpersonen.",
  },
};

const PYRAMID = [
  {
    href: "#weg-reden",
    label: "Mit evi reden",
    detail: "Verstehen, sortieren, einen nächsten Schritt finden",
  },
  {
    href: "#weg-menschen",
    label: "Menschen einbeziehen",
    detail:
      "Freunde, Partner, Familie, Vertrauenspersonen · EVI Guides als geplante zusätzliche Ebene",
  },
  {
    href: "#weg-professionell",
    label: "Professionelle Unterstützung",
    detail:
      "Beratung, ärztliche oder psychotherapeutische Hilfe · Vorbereitung und Begleitung durch evi",
  },
  {
    href: "#akute-gefahr",
    label: "Akute Hilfe",
    detail: "Direkte menschliche Krisen- und Notfallhilfe",
  },
] as const;

/** Four bars mirroring the pyramid, the current step filled. Replaces A/B/C. */
function LevelMark({ level }: { level: 1 | 2 | 3 | 4 }) {
  return (
    <span className="evi-level-mark" aria-hidden="true">
      {[4, 3, 2, 1].map((step) => (
        <i key={step} className={step === level ? "is-active" : undefined} />
      ))}
    </span>
  );
}

function WayHead({ way }: { way: Way }) {
  return (
    <>
      <div className="evi-way-head">
        <LevelMark level={way.level} />
        <p className="evi-eyebrow">{way.eyebrow}</p>
      </div>
      <h3 id={`titel-${way.slug}`}>{way.title}</h3>
      <p className="evi-way-body">{way.body}</p>
      <div className="evi-way-grid">
        <div className="evi-way-situations">
          <h4>Vielleicht kennst du das</h4>
          <ul>
            {way.situations.map((situation) => (
              <li key={situation}>„{situation}“</li>
            ))}
          </ul>
        </div>
        <div className="evi-way-steps">
          <h4>Wie das ablaufen soll</h4>
          <ol className="evi-path">
            {way.steps.map((step, index) => (
              <li key={step}>
                <span aria-hidden="true">{index + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </div>
      <p className="evi-way-outcome">
        <strong>Was am Ende herauskommen soll:</strong> {way.outcome}
      </p>
      <p className="evi-way-limit">{way.limit}</p>
    </>
  );
}

export function SupportContinuum() {
  const [selected, setSelected] = useState<string | null>(null);
  return (
    <section
      id="so-funktioniert"
      className="evi-section evi-continuum"
      aria-labelledby="continuum-title"
    >
      <div className="evi-section-heading">
        <p className="evi-eyebrow">Unterstützung, die ihre Grenzen kennt</p>
        <h2 id="continuum-title">
          Du musst noch nicht wissen, was los ist.
        </h2>
        <p className="evi-continuum-intro">
          evi ist ein Ort, an dem du aussprichst, was dich
          beschäftigt, herausfindest, was gerade hilfreich ist – und nicht allein
          weitersuchen musst, wenn ein Mensch, professionelle Unterstützung oder
          akute Hilfe der bessere Weg ist.
        </p>
        <p className="evi-continuum-disclaimer">
          Keine Diagnose. Keine automatische Einstufung. Kein starrer Ablauf. Und
          kein Ersatz für die Menschen in deinem Leben.
        </p>
      </div>

      <ul className="evi-problem-grid">
        {PROBLEMS.map((problem) => (
          <li key={problem.title}>
            <h3>{problem.title}</h3>
            <p>{problem.body}</p>
          </li>
        ))}
      </ul>
      <p className="evi-problem-note">
        Wie viele Menschen das betrifft und was die Forschung dazu zeigt – mit
        Quellen – steht weiter unten unter{" "}
        <a href="#warum-evi">Unsere Mission</a> und{" "}
        <a href="#forschung">Forschung &amp; Partner</a>.
      </p>

      <p className="evi-continuum-aim">
        Das Ziel von evi ist, dass du danach klarer siehst, weißt, was dir hilft,
        und den Weg zu einem Menschen oder zu passender Unterstützung leichter
        gehst – nicht, dass du möglichst lange mit evi redest.
      </p>

      <div className="evi-continuum-map">
        <h3 className="evi-map-title">Welche Unterstützung passt gerade zu dir?</h3>
        <div className="evi-pyramid-wrap">
          <p className="evi-map-entry">Wähle einen Weg und klappe die Erklärung auf</p>
          <ol
            className="evi-pyramid"
            aria-label="Vier Unterstützungswege, von unten nach oben gelesen. Wähle einen Weg, um die Erklärung darunter aufzuklappen."
          >
            {PYRAMID.map((step) => (
              <li key={step.href}>
                <button type="button" className="evi-pyramid-step" aria-expanded={selected === step.href} aria-controls={step.href.slice(1)} onClick={() => setSelected(selected === step.href ? null : step.href)}>
                  <span className="evi-pyramid-shape" aria-hidden="true" />
                  <span className="evi-pyramid-text">
                    <strong>{step.label}</strong>
                    <small>{step.detail}</small>
                  </span>
                  <span className="evi-pyramid-toggle" aria-hidden="true">{selected === step.href ? "−" : "+"}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <p className="evi-map-note">
          Die Pyramide ordnet Unterstützungswege – ihre Breite zeigt keine Häufigkeit
          oder Diagnose. Jeder Weg steht für sich: Du musst keine Stufe durchlaufen.
          Bei unmittelbarer Gefahr: <a href="tel:112">112</a> oder <Link href="/akute-hilfe">direkt zu akuter Hilfe</Link>.
        </p>
      </div>

      {/* A — the digital core */}
      <article
        className="evi-way"
        id="weg-reden"
        hidden={selected !== "#weg-reden"}
        aria-labelledby="titel-weg-reden"
      >
        <WayHead way={WAYS.a} />

        <details className="evi-way-details"><summary>Geplante Funktionen und deine Kontrolle</summary>
        <div className="evi-capabilities">
          <h4>
            Was evi dafür können soll
            <span className="evi-tag">geplant</span>
          </h4>
          <ul>
            {CAPABILITIES.map((capability) => (
              <li key={capability.title}>
                <strong>{capability.title}</strong>
                <span>{capability.body}</span>
              </li>
            ))}
          </ul>
          <p className="evi-way-limit">
            Diese Funktionen sind beschlossene Produktvision und noch nicht
            gebaut. Nichts davon entsteht ohne deine ausdrückliche Einwilligung,
            und persönliche Gespräche werden weder verkauft noch für Werbung
            ausgewertet.
          </p>
        </div>

        </details>
        <aside className="evi-way-aside">
          <h4>Auch dann, wenn es um jemand anderen geht</h4>
          <p>
            evi ist genauso für Menschen gedacht, die jemanden in ihrem Umfeld
            besser verstehen oder unterstützen möchten. evi hilft dir dann, deine
            Beobachtungen, deine eigene Belastung und mögliche nächste Schritte zu
            sortieren – ohne eine Einschätzung über die andere Person abzugeben.
          </p>
        </aside>
      </article>

      {/* B — humans: first the ones you already have, then EVI Guides */}
      <article
        className="evi-way"
        id="weg-menschen"
        hidden={selected !== "#weg-menschen"}
        aria-labelledby="titel-weg-menschen"
      >
        <WayHead way={WAYS.b} />

        <details className="evi-way-details"><summary>EVI Guides: Aufgaben, Auswahl und Übergabe</summary>
        <div className="evi-guides">
          <div className="evi-guides-head">
            <p className="evi-status-label">EVI Guides · geplant</p>
            <h4 id="evi-guides">
              Und wenn gerade niemand da ist, mit dem du reden möchtest?
            </h4>
            <p>
              Eines kann eine KI grundsätzlich nicht: gelebte menschliche
              Erfahrung und echte Verbindung. Deshalb soll es bei evi{" "}
              <strong>EVI Guides</strong> geben – ausgewählte, geschulte und
              identifizierbare echte Menschen, mit denen du sprechen kannst, wenn
              ein menschliches Gespräch zusätzlichen Wert hat.
            </p>
          </div>

          <div className="evi-guides-cols">
            <div>
              <h5>Wofür sie da sind</h5>
              <ul className="evi-check-list">
                {GUIDE_TASKS.map((task) => (
                  <li key={task}>{task}</li>
                ))}
              </ul>
            </div>
            <div>
              <h5>Warum es sie geben soll</h5>
              <p>
                Guides sind ausdrücklich keine Eskalationsstufe für schwere
                Fälle. Auch ohne Erkrankung oder starke Belastung kann ein Mensch
                das Richtige sein – nach einer Trennung, bei Einsamkeit, vor
                einer schwierigen Entscheidung, bei Konflikten in der Familie
                oder wenn im eigenen Umfeld gerade niemand ist, mit dem du reden
                möchtest.
              </p>
              <p>
                Sie sollen ein menschliches Gespräch leichter zugänglich machen –
                auch ohne Erkrankung und unabhängig von einer Behandlung.
              </p>
              <p>
                Auch ein Guide ersetzt keine Freundschaft. Manchmal möchte man
                aber genau mit jemandem sprechen, der nicht Teil des eigenen
                Lebens ist: der keine Rolle in dem Konflikt hat, den man nicht
                belastet und dem gegenüber man sich später nicht erklären muss.
              </p>
            </div>
          </div>

          <div className="evi-guide-groups">
            <h5>Wer Guide sein kann</h5>
            <ul>
              {GUIDE_GROUPS.map((group) => (
                <li key={group.name}>
                  <strong>{group.name}</strong>
                  <span>{group.body}</span>
                </li>
              ))}
            </ul>
            <p className="evi-guide-quote">
              Ein Experience Guide sagt „Ich kenne eine ähnliche Situation.“ –
              nicht „Ich hatte dasselbe, deshalb weiß ich, was du tun musst.“
            </p>
            <p className="evi-way-limit">
              Eigene Erfahrung allein qualifiziert niemanden. Voraussetzung sind
              Stabilität, Reflexionsfähigkeit, Grenzbewusstsein, ein
              strukturiertes Auswahlverfahren, Schulung und laufende Supervision.
            </p>
          </div>

          <div className="evi-handover">
            <h5>Wie die Übergabe laufen soll</h5>
            <ol>
              {HANDOVER.map((step, index) => (
                <li key={step.title}>
                  <span className="evi-handover-num" aria-hidden="true">
                    {index + 1}
                  </span>
                  <strong>{step.title}</strong>
                  <span>{step.body}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="evi-not-block">
            <h5>Was EVI Guides ausdrücklich nicht sind</h5>
            <ul className="evi-not-list">
              {GUIDES_ARE_NOT.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="evi-way-limit">
              Es gibt bewusst keine 24/7-Zusage. Guides sollen nach verfügbarer
              Kapazität antworten, und die voraussichtliche Antwortzeit soll
              transparent sein. Bei akuter Gefahr darf niemand auf eine
              Guide-Antwort warten – dann zählt direkte akute Hilfe. EVI Guides
              sind noch nicht verfügbar.
            </p>
          </div>
        </div>
        </details>
      </article>

      {/* C — professional support, including help getting a place */}
      <article
        className="evi-way"
        id="weg-professionell"
        hidden={selected !== "#weg-professionell"}
        aria-labelledby="titel-weg-professionell"
      >
        <WayHead way={WAYS.c} />

        <details className="evi-way-details"><summary>Wie die Begleitung zur Behandlung aussehen soll</summary>
        <div className="evi-therapy-block">
          <p className="evi-status-label">Zielbild · noch nicht verfügbar</p>
          <h4>Und wenn es wirklich eine Behandlung braucht?</h4>
          <p>
            Wenn du selbst, Menschen um dich herum oder ein Gespräch mit evi oder
            einem EVI Guide dafürsprechen, dass eine Behandlung sinnvoll wäre,
            soll die Suche nicht allein an dir hängen bleiben. Ein EVI Guide soll
            dich durch diesen Weg begleiten können: Anlaufstellen heraussuchen,
            Anfragen vorbereiten, den Überblick über Rückmeldungen behalten und
            dranbleiben, wenn du dafür gerade keine Kraft hast.
          </p>
          <p className="evi-therapy-why">
            Wer belastet ist, hat oft am wenigsten Kraft für Telefonlisten und
            Wartelisten. Genau diese Arbeit soll nicht zusätzlich an den Menschen
            hängen, denen es ohnehin schlecht geht.
          </p>
          <p className="evi-way-limit">
            Das ist ein Zielbild, kein bestehendes Angebot – Umfang und Grenzen
            dieser Begleitung sind noch nicht abschließend festgelegt. evi kann
            keinen Therapieplatz zusagen, keine Wartezeit verkürzen und keine
            Aufnahme garantieren. Ob und wie behandelt wird, entscheiden
            qualifizierte Fachpersonen und die jeweilige Praxis oder Klinik.
          </p>
        </div>

        </details>
        <aside className="evi-way-aside">
          <h4>Fachliche Hilfe ist kein Scheitern</h4>
          <p>
            Sich Unterstützung zu holen ist keine letzte Option, sondern für
            viele Situationen einfach der passende Weg. evi soll eine laufende
            Behandlung später auch ergänzend begleiten können – zum Beispiel beim
            Sortieren von Gedanken zwischen Terminen. Es steuert die Behandlung
            nicht, stellt sie nicht infrage und ersetzt keine klinische
            Einschätzung.
          </p>
        </aside>
      </article>

      <div className="evi-continuum-critical">
        <h3>Wenn normale evi-Unterstützung nicht mehr ausreicht.</h3>
        <p>
          In einer kritischen Situation soll evi die normale Reflexionslogik
          zurückfahren und menschliche, professionelle oder Krisenunterstützung
          stärker priorisieren.
        </p>
        <p className="evi-way-limit">
          Diese Safety-Logik ist ein geplantes Produktkonzept. evi kann eine
          Krise nicht garantiert erkennen oder ausschließen.
        </p>
      </div>

      <div className="evi-continuum-acute" id="akute-gefahr" hidden={selected !== "#akute-gefahr"}>
        <div className="evi-acute-copy">
          <p className="evi-status-label">
            <LevelMark level={4} />
            Akute Hilfe
          </p>
          <h3>In akuter Gefahr: direkt menschliche Hilfe.</h3>
          <p>
            Bei unmittelbarer Gefahr zählt direkte menschliche Hilfe. Du musst
            vorher keine evi-Stufe durchlaufen und nicht erst mit evi sprechen.
          </p>
          <p className="evi-way-limit">
            evi ist kein Krisen- oder Notfalldienst und EVI Guides sind kein
            Ersatz für akute Hilfe.
          </p>
        </div>
        <div className="evi-acute-actions">
          <Link href="/akute-hilfe" className="evi-acute-cta">
            Akute Hilfe finden
          </Link>
          <p>
            Bei unmittelbarer Gefahr: <a href="tel:112">112</a>. Zum Reden, rund
            um die Uhr: Telefonseelsorge{" "}
            <a href="tel:08001110111">0800 111 0 111</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
