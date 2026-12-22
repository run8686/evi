# Evi Landingpage – Neugestaltung und kritische Review

Recherche: 9. September 2026. Abschlussprüfung: 10. September 2026.
Lokaler Arbeitsstand im Repository `/Users/Run/Documents/evi-landingpage`; kein Deployment-Nachweis.

## Ergebnis und Gestaltungsentscheidung

Der bisherige lange Ablauf wurde durch eine redaktionelle Seite mit acht Abschnitten ersetzt: Hero, Unterstützungswege, Gesprächsbeispiel, Mission, Zielgruppe und Grenzen, Forschung und Partner, Early Access, FAQ. Die exakte gewünschte Headline und der Absatz darunter bleiben erhalten. Im Hero steht ausschließlich das vorhandene erste Foto. Evis bestehende Farben, Logo und Schriftfamilie bleiben bestehen.

Die Inspiration durch [Empathy](https://www.empathy.com/) betrifft großzügige Typografie, klare Zweispaltenbereiche, ruhige Farbflächen und Informationen auf Abruf. Keine fremden Fotos, Logos, Nutzerzahlen oder Ergebnisbehauptungen wurden übernommen. Die Pyramide ist ein interaktives Erklärmodell, keine medizinische Einstufung. Vier Ebenen sind unabhängig anwählbar. Pfeile zeigen jeweils mögliche nächste Schritte. Detailwechsel sind kurz animiert; bei reduzierter Bewegung bleiben alle Inhalte ohne Animation erreichbar. Der frühere lange Scroll-Zwang und die wechselnden Hero-Bilder entfallen.

Forschungsdetails, politische Einordnung und Finanzierungsfragen sind aufklappbar. Das Gespräch ist ausdrücklich als Konzept gekennzeichnet. Die separate Produktseite mit Screenshots ist entsprechend dem Auftrag für einen späteren Arbeitsschritt vorgesehen.

## Quellenregister und Grenzen

Die URLs und Veröffentlichungsdaten werden zentral in `src/lib/content/evidence.ts` gepflegt und direkt neben den entsprechenden Aussagen angezeigt. Erhebungsjahr und Publikationsjahr sind getrennt.

| Aussage | Primärquelle | Einordnung |
| --- | --- | --- |
| Etwa ein Viertel mit auffälligen depressiven oder Angstsymptomen | [RKI, Panel 2024, veröffentlicht 5.12.2025](https://edoc.rki.de/bitstream/handle/176904/13098/JHealthMonit_2025_4_Panel_Depression_Angst.pdf) | Screening, keine Diagnosen. Nicht als Prävalenzzahl für 2026 ausgegeben. Bei der Recherche keine neuere vergleichbare Panel-Veröffentlichung gefunden; kein Anspruch auf vollständige Literaturabdeckung. |
| GKV-Ausgaben im ersten Halbjahr 2026 +7,1 %, Beitragseinnahmen +4,1 % | [BMG, 4.9.2026](https://www.bundesgesundheitsministerium.de/presse/pressemitteilungen/finanzentwicklung-der-gkv-im-1-halbjahr-2026) | Gesamte GKV, nicht nur psychische Erkrankungen. Kein Beleg für Evis Einsparpotenzial. |
| GKV-Reform und Änderungen der Psychotherapie-Vergütung | [BMG, Bundestagsbeschluss 10.7.2026](https://www.bundesgesundheitsministerium.de/presse/pressemitteilungen/bundestag-beschliesst-gkv-beitragssatzstabilisierunggesetz-pm-10-07-2026) | Beschlussbericht und konkrete Änderungen; Primärversorgung laut BMG vom 4.9. weiterhin Vorhaben. Keine daraus abgeleitete Zulassung oder Erstattung für Evi. Keine eigenständige rechtliche Begutachtung. |
| Chancen digitaler Gesprächssysteme | [Alamdarloo et al., 29.5.2026](https://www.nature.com/articles/s41746-026-02820-1) | 48 randomisierte Studien, 28.071 Teilnehmende. Heterogene Systeme, überwiegend nicht heutige generative Chatbots. Keine Studie zu Evi. |
| Einschränkungen der Effekte | [Hang et al., 12.6.2026](https://www.nature.com/articles/s41746-026-02886-x) | Engere Übersicht mit 15 Studien; Publikationsverzerrungen verändern einzelne Schlussfolgerungen. Nicht zu einem pauschalen Nutzenversprechen verdichten. |
| Mögliche Schäden | [Diel et al., 20.8.2026](https://www.nature.com/articles/s41746-026-03054-x) | Scoping Review; keine pauschale Schadenshäufigkeit und kein Sicherheitsnachweis für Evi. |
| Vergleichbare Ansätze | [Wysa](https://www.wysa.com/clinical-evidence), [HelloBetter](https://hellobetter.de/forschung/) | Anbieterinformationen. Internationales KI-Gesprächsangebot versus deutsche strukturierte Therapieprogramme; keine identischen Produkte, keine Partner von Evi. |

## Selbstkritische Inhaltsreview

**Versteht eine neue Person das Produkt?** Die KI-Einordnung steht bereits im Hero. Drei konkrete Schritte und ein kurzes Beispiel zeigen, was Reflexion im Alltag bedeuten soll. Die Abgrenzung erklärt Erwachsene, deutschsprachige Nutzung, eigene Themen und Sorgen um andere. Ein Nutzertest mit Außenstehenden wurde nicht durchgeführt; tatsächliche Verständlichkeit und Conversion bleiben zu messen.

**Wird Early Access ehrlich erklärt?** Dauerhafte Kostenfreiheit ist die ausdrücklich gewünschte Produktentscheidung. Die Seite erklärt zugleich, dass die Finanzierung noch aufgebaut wird. Anmeldung ist eine Vormerkung mit E-Mail-Bestätigung, keine sofortige Freischaltung und keine garantierte Einladung. Das bestehende Formular und der Versandablauf bleiben erhalten.

**Überzeugt das kritische Partner?** Die Argumentation ist prüfbar und vermeidet erfundene Ergebnisse. Sie ersetzt keine Due Diligence. Eigene Nutzennachweise, Betriebskosten, tragfähige Finanzierung, fachlich geprüfte Produktgrenzen und konkrete App-Datenflüsse bleiben offen. Genannte Studien liefern Forschungsansätze, keinen Wirkungsnachweis. Hochschulen oder Investoren werden nicht als bestehende Partner dargestellt.

**Kann jedem geholfen werden?** Ein universeller Erfolg lässt sich nicht seriös zusagen. Die Seite beschreibt den inklusiven Anspruch und benennt Grenzen. Akute Hilfe führt direkt zu Menschen; keine garantierte Erkennung oder automatische Übernahme durch Guides. Guides und persönlicher Kontext bleiben als Planung gekennzeichnet. Das Ziel ist Selbstständigkeit und Verbindung mit Menschen, nicht maximale Nutzungsdauer.

**Was verhindert vollständiges Vertrauen weiterhin?** `src/app/impressum/page.tsx` enthält weiterhin Platzhalter, obwohl der Footer bereits Anbieterangaben zeigt. Diese bestehenden Angaben müssen vom Verantwortlichen vollständig und konsistent geliefert und fachlich geprüft werden. Sie wurden nicht erfunden. Das ist ein offener Punkt vor einer belastbaren öffentlichen Freigabe.

## Tatsächlich ausgeführte Prüfungen

- ESLint erfolgreich nach Korrektur der internen Navigation auf Next Link.
- TypeScript-Prüfung erfolgreich.
- Produktionsbuild mit `npm run build -- --webpack` erfolgreich, einschließlich statischer Routen und TypeScript.
- Standard-Turbopack-Build in dieser Umgebung nicht erfolgreich: zunächst Google-Font-Netzwerkzugriff, nach Freigabe Portbindung des CSS-Prozesses mit EPERM. Keine Behauptung, dass der unveränderte Standard-Build hier grün ist.
- Browserprüfung mit nativem Chrome und DevTools: Desktop 1440 × 900, Mobil 390 × 844. Hero, Pyramide, Produktbeispiel, Mission, Forschung, Formular und mobile Navigation visuell angesehen. Keine sichtbaren Überschneidungen in den geprüften Ansichten.
- Alle vier Pyramidenauswahlen am Desktop geprüft; mobile Auswahl und Erklärung auch bei emuliertem `prefers-reduced-motion: reduce` geprüft.
- Mobile Menüöffnung und Escape-Schließen mit Fokus auf dem Menüknopf geprüft.
- Forschungs- und Vergleichsdisclosures geöffnet; verlinkte Inhalte im Browser-Accessibility-Tree nachgewiesen. Quellenrecherche separat mit Web-Zugriff.
- Leeres Anmeldeformular: Browser fordert E-Mail-Eingabe an. Keine echte Registrierung oder E-Mail ausgelöst; Double-Opt-In nicht erneut Ende-zu-Ende getestet.
- `/frag-evi` geladen und Navigation zurück zu `/#early-access` geprüft. Chat-Wissensstand auf Kostenentscheidung und Planungsstatus abgestimmt; kein neuer Modellantwort-Test durchgeführt.
- Saubere Inkognito-Prüfung ohne Laufzeit- oder Hydrationsfehler. Im normalen Profil gab es Erweiterungsfehler und eine Hydrationswarnung; im Entwicklungsbetrieb außerdem Font-Preload-Warnungen. Kein pauschaler WCAG- oder Performance-Nachweis.

## Umfang und unveränderte Arbeit

Die bereits vorhandenen Änderungen an `docs/runbook-logo-in-mailclients.md` und `scripts/verify-bimi.mjs` wurden nicht bearbeitet. Kein Commit, Push oder Produktionsdeployment. Keine Änderungen am Waitlist-Backend, an Versandkonfiguration oder DNS. Die spätere Screenshot-Produktseite ist nicht Bestandteil dieses Arbeitsschritts.

## Werkzeugstatus zum Abschluss

Das abschließende Zurücksetzen der emulierten Bewegungseinstellung in Chrome wurde von der automatischen Freigabe mit „Your workspace is out of credits“ abgewiesen. Die zuvor ausgeführten Sicht- und Funktionstests bleiben dokumentiert; das Zurücksetzen wurde nicht als erfolgreich ausgegeben. In der Prüfansicht kann reduzierte Bewegung weiterhin emuliert sein.

## Ergänzung aus dem geteilten Gespräch „Scope festlegen“

Der [vom Owner bereitgestellte Gesprächsstand](https://chatgpt.com/share/e/6aa25e79-e884-83eb-b139-1f9e2d86d735) war im angemeldeten Browser lesbar. Die öffentliche Web-Abfrage lieferte keinen Gesprächstext. Gelesen wurden die Nutzerfrage mit Bild und die zugehörige Antwort. Die darin genannten Master- und Strategiedokumente sind Referenzen des Gesprächs, keine in diesem Arbeitsschritt erneut überprüften Quellen.

Die nutzbare Präzisierung: Evi soll einen eigenen Wert bei nicht-akuten Alltagsthemen haben, auch wenn keine professionelle Versorgung nötig ist. Persönliche Klarheit kann bereits das Ergebnis sein; der Übergang zu Menschen bleibt eine mögliche Fortsetzung. Deshalb wurden der Einstieg und die erste Erklärung der Pyramide, die Zielgruppenbeschreibung, die Einordnung im Partnerbereich und eine FAQ-Antwort geschärft. Der Landingpage-Chat erhält dieselbe begrenzte redaktionelle Präzisierung. Headline, Hero-Absatz, Layout, Kostenentscheidung und wissenschaftliche Quellen bleiben unverändert.

„Vorstufe“ wird nicht als öffentliches Hauptlabel übernommen: Es kann nahelegen, dass Reflexion zwangsläufig zur Behandlung führt. „Digitales Wartezimmer“ und ausschließliche Therapieplatz-Überbrückung verengen den Zweck ebenfalls. Ein Gespräch mit ChatGPT ist eine Quelle für die vorgeschlagene Positionierung, kein Nachweis von Wirksamkeit, regulatorischem Status oder tatsächlicher Funktionsverfügbarkeit. Die globalen Produkt- und Strategiedokumente wurden nicht geändert.

Prüfung dieser Textergänzung: ESLint, TypeScript und `git diff --check` erfolgreich. Die neue Pyramidenüberschrift, der Einleitungstext und die erste Erklärung wurden im lokalen Chrome sowohl im Accessibility-Tree als auch visuell kontrolliert. Kein erneuter vollständiger Build oder Modellantwort-Test für diese redaktionelle Ergänzung.
