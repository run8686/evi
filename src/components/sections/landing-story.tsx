import Image from "next/image";
import Link from "next/link";
import { EVIDENCE, EVIDENCE_REVIEWED } from "@/lib/content/evidence";
import { SUPPORT_EMAIL } from "@/lib/constants";

function Source({
  source,
}: {
  source: { label: string; href: string; date?: string };
}) {
  return (
    <a
      className="evi-source"
      href={source.href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {source.label}
      {source.date ? ` · ${source.date}` : ""}
      <span className="sr-only"> (öffnet in neuem Tab)</span>
    </a>
  );
}

export function ProductApproach() {
  return (
    <section
      className="evi-section evi-approach"
      id="unser-ansatz"
      aria-labelledby="approach-title"
    >
      <div className="evi-approach-copy">
        <p className="evi-eyebrow">So soll evi arbeiten</p>
        <h2 id="approach-title">
          Aus „Was ist los mit mir?“ wird ein nächster Schritt.
        </h2>
        <p>
          Ein Gespräch über deine konkrete Situation. Du schreibst, evi fragt
          nach. Du entscheidest, was für dich passt.
        </p>
        <ol className="evi-method">
          <li>
            <span>01</span>
            <div>
              <h3>Erst verstehen.</h3>
              <p>Was ist passiert? Was beschäftigt dich daran?</p>
            </div>
          </li>
          <li>
            <span>02</span>
            <div>
              <h3>Gemeinsam sortieren.</h3>
              <p>Was weißt du, was vermutest du und was brauchst du?</p>
            </div>
          </li>
          <li>
            <span>03</span>
            <div>
              <h3>Im Leben weiterkommen.</h3>
              <p>Ein Gedanke, ein Gespräch oder der Weg zu passender Hilfe.</p>
            </div>
          </li>
        </ol>
        <aside className="evi-supporting-others" aria-labelledby="supporting-others-title">
          <h3 id="supporting-others-title">
            Auch dann, wenn es um jemand anderen geht.
          </h3>
          <p>
            Du möchtest jemanden in deinem Umfeld besser verstehen oder
            unterstützen? Auch dafür ist evi gedacht.
          </p>
          <p>
            Im Mittelpunkt stehen deine Beobachtungen, deine eigene Belastung
            und mögliche nächste Schritte – ohne die andere Person zu beurteilen.
          </p>
        </aside>
        <Link href="/frag-evi" className="evi-text-link">
          Fragen zum Produkt? Frag evi
        </Link>
      </div>
      <figure className="evi-product-preview">
        <div className="evi-phone-preview" aria-label="Entwurf der evi Startansicht mit Gesprächseinstieg, Inkognito, Check-in und Erinnerungen">
          <div className="evi-phone-status"><span>9:41</span><span aria-hidden="true">● ▰</span></div>
          <div className="evi-phone-mode"><Image src="/assets/logo-mascot.png" alt="" width={28} height={24} /> Persönlicher Modus</div>
          <h3>Hallo, Lena</h3>
          <p className="evi-phone-question">Was beschäftigt dich gerade?</p>
          <div className="evi-phone-talk">Reden</div>
          <div className="evi-phone-options"><span>Inkognito</span><span>Check-in</span></div>
          <div className="evi-phone-card"><small>Gespräch fortsetzen</small><p>Wir hatten zuletzt über deine Entscheidung gesprochen.</p><span>vor 2 Tagen · Memory aktiv</span></div>
          <div className="evi-phone-card"><small>Offener Gedanke</small><p>„Ich möchte mit meiner Schwester reden, weiß aber nicht, wie ich anfange.“</p><span>von dir gespeichert am 12. März</span></div>
          <div className="evi-phone-options evi-phone-tiles"><span>Journal</span><span>Erinnerungen</span></div>
          <div className="evi-phone-bottom"><span>Start</span><span>Gespräche</span><Image src="/assets/logo-mascot.png" alt="" width={36} height={32} /><span>Memory</span><span>Mehr</span></div>
        </div>
        <figcaption className="evi-concept-label">
          Produktvorschau – Beispielhafter Auszug der Anwendung.
        </figcaption>
      </figure>
    </section>
  );
}

export function Mission() {
  return (
    <section
      className="evi-mission"
      id="warum-evi"
      aria-labelledby="mission-title"
    >
      <div className="evi-section">
        <div className="evi-mission-top">
          <div>
            <p className="evi-eyebrow">Unsere Mission</p>
            <h2 id="mission-title">
              Du musst nicht erst am Limit sein, um Unterstützung zu verdienen.
            </h2>
          </div>
          <div className="evi-mission-copy">
            <p>
              Über sich nachzudenken sollte so selbstverständlich sein wie auf
              den eigenen Körper zu achten. Ohne Scham. Ohne die Frage, ob es
              schon „schlimm genug“ ist.
            </p>
            <p>
              Wir wollen Orientierung früher zugänglich machen, echte
              Verbindungen stärken und Wege zu Hilfe erleichtern. Das kann
              langfristig auch Versorgung entlasten. Ob evi das erreicht, wollen
              wir überprüfen.
            </p>
          </div>
        </div>
        <div className="evi-facts">
          <article>
            <span className="evi-fact-number">1 von 4</span>
            <h3>Belastung ist keine Ausnahme.</h3>
            <p>
              Etwa 25 % der Erwachsenen in Deutschland berichteten 2024
              depressive oder Angstsymptome in auffälliger Ausprägung.
            </p>
            <Source source={EVIDENCE.rki} />
            <p className="evi-fact-note">
              Screening-Fragebögen, keine ärztlichen Diagnosen. Erhebung 2024,
              veröffentlicht 2025.
            </p>
          </article>
          <article>
            <span className="evi-fact-number">+7,1 %</span>
            <h3>Versorgung steht unter Druck.</h3>
            <p>
              So stark stiegen die GKV-Ausgaben für Leistungen und Verwaltung im
              1. Halbjahr 2026 gegenüber dem Vorjahr. Die Beitragseinnahmen
              stiegen um 4,1 %.
            </p>
            <Source source={EVIDENCE.finance} />
            <p className="evi-fact-note">
              Gesamte GKV; kein Maß allein für psychische Erkrankungen.
            </p>
          </article>
          <article className="evi-principle">
            <span className="evi-fact-number">0 €</span>
            <h3>Für dich. Auch in Zukunft.</h3>
            <p>
              Unterstützung darf für uns nicht vom Geldbeutel abhängen. Deshalb
              sollst du für evi niemals bezahlen müssen.
            </p>
            <span className="evi-source">
              Unsere langfristige Produktentscheidung
            </span>
            <p className="evi-fact-note">
              Keine Bezahlschranke für Endnutzer. Die Finanzierung ist noch im
              Aufbau.
            </p>
          </article>
        </div>
        <details className="evi-disclosure evi-policy">
          <summary>
            Was die Reformen 2026 damit zu tun haben{" "}
            <span aria-hidden="true">+</span>
          </summary>
          <div>
            <p>
              Der Bundestag hat am 10. Juli 2026 das
              GKV-Beitragssatzstabilisierungsgesetz beschlossen. Nach Angaben
              des BMG sollen die Maßnahmen die Finanzen ab 2027 stabilisieren.
              Ein verbindliches Primärversorgungssystem war am 4. September 2026
              weiterhin ein Reformvorhaben.
            </p>
            <p>
              Auch die Finanzierung von Psychotherapie verändert sich: Laut BMG
              werden bisher gesondert vergütete Leistungen überwiegend in das
              gemeinsame Budget der ambulanten Versorgung zurückgeführt.
              Begonnene Behandlungen sollen bis zum Abschluss ohne Honorarabzug
              vergütet werden.
            </p>
            <p>
              Für uns ist das ein Anlass, einfachere Wege zur passenden
              Unterstützung zu entwickeln. Daraus folgt weder eine Zulassung
              noch eine Erstattung oder ein Wirksamkeitsnachweis für evi. Eine
              Entlastung des Systems ist unser Ziel, noch kein gemessenes
              Ergebnis.
            </p>
            <div className="evi-source-list">
              <Source source={EVIDENCE.reform} />
              <Source source={EVIDENCE.finance} />
            </div>
          </div>
        </details>
      </div>
    </section>
  );
}

export function AudienceAndBoundaries() {
  return (
    <section
      id="vertrauen"
      className="evi-section"
      aria-labelledby="audience-title"
    >
      <div className="evi-section-heading">
        <p className="evi-eyebrow">Für wen evi da sein soll</p>
        <h2 id="audience-title">
          Für das, was dich beschäftigt.
          <br />
          Mit Klarheit über die Grenzen.
        </h2>
      </div>
      <div className="evi-audience-grid">
        <article className="evi-audience-yes">
          <h3>Ein Anfang für dich.</h3>
          <p>
            Für Erwachsene ab 18, die auf Deutsch über Stress, Konflikte,
            Entscheidungen oder ihre eigenen Reaktionen nachdenken möchten. Auch
            wenn du dir um jemanden Sorgen machst.
          </p>
          <p>
            Es muss keine Erkrankung dahinterstecken. Auch mit einer bestehenden
            Erkrankung kann Reflexion im Alltag hilfreich sein – evi soll dabei
            keine Behandlung übernehmen.
          </p>
        </article>
        <article>
          <h3>Ein Begleiter mit Grenzen.</h3>
          <p>
            evi ist KI, kein Mensch. Es kann sich irren. Es soll weder
            Freundschaften noch Therapie, Diagnostik oder medizinische
            Behandlung ersetzen.
          </p>
          <p>
            Wir können nicht versprechen, dass evi jedem hilft. Unser Maßstab
            ist mehr Orientierung und Selbstständigkeit – nicht möglichst viel
            Zeit in der App.
          </p>
          <Link href="/akute-hilfe" className="evi-text-link">
            Bei akuten Notlagen direkt zu menschlicher Hilfe{" "}
          </Link>
        </article>
      </div>
    </section>
  );
}

export function ResearchAndPartners() {
  return (
    <section
      className="evi-research"
      id="forschung"
      aria-labelledby="research-title"
    >
      <div className="evi-section evi-research-layout">
        <div className="evi-research-intro">
          <p className="evi-eyebrow">Forschung, Hochschulen & Partner</p>
          <h2 id="research-title">
            Ein guter Anspruch muss sich prüfen lassen.
          </h2>
          <p>
            Digitale Unterstützung hat Potenzial. Vertrauen entsteht, wenn
            Nutzen und Grenzen offenliegen. Auch bei evi.
          </p>
          <a
            className="evi-partner-link"
            href={`mailto:${SUPPORT_EMAIL}?subject=Austausch%20zu%20evi`}
          >
            Über Forschung oder Partnerschaft sprechen{" "}
          </a>
          <p className="evi-review-date">
            Quellen geprüft: {EVIDENCE_REVIEWED}
          </p>
        </div>
        <div className="evi-research-details">
          <details className="evi-disclosure">
            <summary>
              Was die Forschung zeigt – und was nicht{" "}
              <span aria-hidden="true">+</span>
            </summary>
            <div>
              <p>
                Eine Meta-Analyse von 2026 umfasst 48 randomisierte Studien mit
                28.071 Teilnehmenden. Sie findet im Mittel kleine bis moderate
                Verbesserungen bei Depression, Angst und Stress. Untersucht
                wurden unterschiedliche KI- und regelbasierte Systeme,
                überwiegend keine heutigen generativen Chatbots.
              </p>
              <Source source={EVIDENCE.meta} />
              <p>
                Eine engere Übersicht zu 15 Studien zeigt ein differenzierteres
                Bild: Nach Korrektur möglicher Publikationsverzerrungen waren
                die Effekte auf generalisierte Angst und Stress nicht
                signifikant. Das unterstreicht, wie stark Ergebnisse von Ansatz
                und Auswertung abhängen.
              </p>
              <Source source={EVIDENCE.limits} />
              <p>
                Eine Übersicht vom August 2026 untersucht auch Risiken wie
                problematische Bindung und schädliche Antworten. Sie erlaubt
                keine pauschale Aussage darüber, wie häufig solche Schäden
                auftreten.
              </p>
              <Source source={EVIDENCE.harms} />
              <p className="evi-evidence-limit">
                Keine dieser Studien untersucht evi. Sie begründen
                Forschungsfragen, kein Wirkversprechen für unser Produkt.
              </p>
            </div>
          </details>
          <details className="evi-disclosure">
            <summary>
              Wo evi steht und was wir nachweisen wollen{" "}
              <span aria-hidden="true">+</span>
            </summary>
            <div>
              <p>
                evi ist in Entwicklung. Eine eigene klinische Wirksamkeit, eine
                nachgewiesene Kostenersparnis oder eine garantierte
                Krisenerkennung behaupten wir nicht.
              </p>
              <p>
                Mit geeigneten Forschungspartnern wollen wir prüfen: Verstehen
                Menschen ihre Situation besser? Finden sie passende nächste
                Schritte? Werden Grenzen erkannt? Und entstehen unerwünschte
                Effekte oder eine ungesunde Bindung?
              </p>
              <p>
                Vor dem Test persönlicher Gespräche müssen Datenschutz,
                fachliche Grenzen und der Umgang mit kritischen Situationen für
                den jeweiligen Testumfang geprüft sein. Veröffentlichte
                Ergebnisse sollen auch zeigen, für wen evi nicht ausreichend
                ist.
              </p>
            </div>
          </details>
          <details className="evi-disclosure">
            <summary>
              Wie evi sich einordnet <span aria-hidden="true">+</span>
            </summary>
            <div>
              <p>
                evis Kern ist ein eigener Raum für Reflexion und Orientierung im
                Alltag – auch ohne Bedarf an professioneller Versorgung. Wenn
                ein Gespräch mit einer vertrauten Person, Beratung oder
                fachliche Hilfe sinnvoll ist, soll evi den Schritt dorthin
                erleichtern. Spezialisierte Therapieprogramme verfolgen einen
                anderen, behandlungsbezogenen Zweck.
              </p>
              <p>
                Ein internationaler Bezugspunkt ist Wysa mit einem
                KI-Gesprächsangebot. In Deutschland veröffentlicht HelloBetter
                Forschung zu strukturierten digitalen Therapieprogrammen. Das
                sind unterschiedliche Ansätze, keine identischen Produkte.
              </p>
              <div className="evi-source-list">
                <Source source={EVIDENCE.wysa} />
                <Source source={EVIDENCE.helloBetter} />
              </div>
              <p>
                Die Links führen zu Angaben der Anbieter. Sie sind weder
                Partnernachweise noch Belege für die Wirksamkeit von evi.
              </p>
            </div>
          </details>
          <details className="evi-disclosure">
            <summary>
              Kostenlos für Nutzer. Wie soll das tragfähig werden?{" "}
              <span aria-hidden="true">+</span>
            </summary>
            <div>
              <p>
                Dass Endnutzer dauerhaft nichts bezahlen, ist unsere
                Produktentscheidung. Eine mögliche Finanzierung über
                institutionelle Partner und Förderung muss wirtschaftlich
                tragfähig ausgestaltet werden. Gesicherte Verträge oder eine
                abgeschlossene Finanzierung sagen wir hier nicht zu.
              </p>
              <p>
                Für Hochschulen steht ein leichterer Zugang zu Orientierung im
                Mittelpunkt; für Forschungspartner die überprüfbare Wirkung; für
                Investoren ein verantwortbares, dauerhaft finanzierbares
                Angebot. Nutzung, Kosten und Nutzen müssen wir dafür im realen
                Betrieb belegen.
              </p>
              <p>
                Unsere Leitlinie: Persönliche Gespräche sollen weder verkauft
                noch für Werbeprofile genutzt werden. Für die spätere App müssen
                konkrete Datenflüsse und Schutzmaßnahmen vor ihrer Nutzung
                nachvollziehbar erklärt sein. Die{" "}
                <Link href="/datenschutz">Datenschutzerklärung</Link> beschreibt
                die aktuelle Website.
              </p>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
