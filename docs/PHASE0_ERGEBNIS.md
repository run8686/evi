# Phase 0 – Ergebnis

Stand: 02.12.2026. Grundlage: `A:docs/BESTANDSAUFNAHME_2026-12-01.md`, vollständig gelesen. Deren SHA-256 ist unverändert: `32192957bdba99eee08637bc2f589b96decd4c24c39241dc4df33c3dab5b3d6c`.

`A:` bezeichnet `/Users/Run/Developer/evi-v2`. `L:` bezeichnet `/Users/Run/Developer/evi-landingpage`. Pfade ohne Präfix in den Abschnitten B und C gehören zum Landing-Repo. Dieser Bericht liegt identisch in beiden Repos.

## Ergebnis und Grenzen

Die Wartelisten-Fixes sind auf `fix/phase0-waitlist` vorbereitet und lokal geprüft. 28 Tests, Typecheck, Lint, Build und zwei echte PostgreSQL-Integrationsläufe sind grün. Der aktualisierte Landing-Lockfile hat laut `npm audit` 0 Schwachstellen. Die produktiven Risiken sind noch vorhanden, weil weder eine Migration noch ein Deploy erfolgt ist. Beide Produkte haben Quellstandsdrift: Die App enthält nur im Deployment vorhandenen PostgreSQL-Memory-Code; die öffentliche Landingpage liefert eine andere, statische Fassung als der beauftragte Checkout aus.

Es gab keine Commits, Pushes, Deploys oder produktiven Datenänderungen. Keine Wartelistenzeilen wurden gelesen. Die Datenbanktests verwenden ausschließlich selbst erzeugte synthetische Daten in lokalen Testinstanzen. Es wurden keine vorhandenen App-Dateien wiederhergestellt, gelöscht oder verändert. Der vorbestehende App-Arbeitsstand blieb erhalten.

## A – Quellstand

### A1. Die 85 fehlenden Mobile-Dateien

| Prüfung | Ergebnis / Beleg |
|---|---|
| Ausgangsstand | `design/landing-v2`, HEAD `9c1a697deba232422ee4b446780e2556bdce7981`. Jetzt neuer Branch `chore/phase0-quellstand` auf demselben Commit. |
| Arbeitsbaum | `git diff --name-only --diff-filter=D`: 85 Löschungen, alle unter `apps/mobile`. Sie sind uncommittet. Hinzu kommen die schon vorhandenen zwei Journalzeilen und ungetrackte Dokumente. |
| Worktrees | `git worktree list`: Haupt-Checkout und `/Users/Run/Developer/evi-v2-demo2` auf `demo/investor-2026-10-b`, HEAD `1b865e784f365cb7506c1ccabc66b9b61befc489`. |
| Demo2-Inhalt | Alle 85 Pfade sind dort vorhanden. Ein Bytevergleich gegen `git show 9c1a697:<Pfad>` ergibt 80 identische und fünf geänderte Dateien. Demo2 enthält insgesamt 97 getrackte Mobile-Dateien. |
| Fünf Abweichungen | `(tabs)/index.tsx`, `(tabs)/more.tsx`, `journal.tsx`, `tests/empty-states-scroll.test.ts`, `tests/status-rows-wrap.test.ts`, jeweils unter `apps/mobile`. Das sind Demo2-Anpassungen, keine verschwundenen Dateien. |
| Ungetrackte Dateien / Stash | `git -C ../evi-v2-demo2 status --porcelain --untracked-files=all`: leer. `git stash list`: leer. Ignorierte Build-Artefakte sind damit nicht als Quellstand freigegeben. |
| Reflog | Demo2 entstand am 24.10.2026 um 20:59 +0200. Sein Commit folgte um 21:17. Im Haupt-Checkout wurde am 26.10. um 16:37 +0100 vom Demo1-Branch zurück auf `design/landing-v2` gewechselt. |
| Absicht | **[UNGEPRÜFT]** Git dokumentiert keine uncommitteten Dateisystemlöschungen. Es gibt keinen Beleg, wer die Dateien entfernte oder weshalb. Ein Umzug ist nicht nachgewiesen. Ein sauberer zweiter Worktree ist kein Beweis für eine beabsichtigte Löschung im ersten. |

Die Dateien sind somit im Git-Stand und im zweiten Worktree erhalten. Die Ursache des leeren Hauptverzeichnisses ist offen. Es wurde nichts zurückkopiert.

### A2. Herkunft des Vercel-Deployments

MCP `get_deployment` für `dpl_6uf8oZK8Y1DK61i7m4NMj51Qot34`, mit `withGitRepoInfo=true`: READY, Produktion, Region `fra1`, erstellt am 28.10.2026 um 17:11:45 UTC. Die Antwort enthält leere `meta` und keine Git-Zuordnung. MCP `list_deployment_files` liefert vollständig 143 Dateien: 125 Quelldateien unter `src/` und 18 Ausgabeeinträge. Das äußere `src/` wurde für den Vergleich entfernt.

Die UIDs entsprechen bei den bestätigten Treffern dem SHA-1 des rohen Dateiinhalts. Verglichen wurde mit `git ls-tree`, `git show` und lokalem SHA-1. Die Tabelle gilt für die 125 deployten Quelldateien, nicht für den gesamten Mobile-Quellbaum.

| Stand | Bytegleich | Vorhanden, anders | Nicht vorhanden |
|---|---:|---:|---:|
| `design/landing-v2@9c1a697` | 103 | 11 | 11 |
| `chore/phase0-quellstand@9c1a697` | 103 | 11 | 11 |
| `demo/investor-2026-10@ad51851` | 99 | 16 | 10 |
| `demo/investor-2026-10-b@1b865e7` | 103 | 11 | 11 |
| `origin/main@6e68e65`, zusätzliche Gegenprobe | 23 | 9 | 93 |
| Aktueller Haupt-Arbeitsbaum | 103 | 10 | 12 |
| Aktueller Demo2-Arbeitsbaum | 103 | 11 | 11 |

Die elf Abweichungen zu `9c1a697` betreffen `apps/mobile/package.json`, `package-lock.json`, `packages/contracts/src/ft/turn.ts`, `packages/contracts/src/index.ts`, `patches/README.md`, `scripts/apply-native-patches.mjs`, `src/modules/conversation/index.ts`, `src/modules/conversation/server/ft-access.server.ts`, `tests/integration/api-foundation-route.test.ts`, `tests/integration/no-implicit-migrations.test.ts` und `tests/unit/ft-endpoint.test.ts`.

Die elf dort fehlenden Dateien sind:

- `packages/contracts/src/ft/memory.ts`
- `src/app/api/v1/ft/memory/route.ts`
- `src/infrastructure/config/memory-environment.server.ts`
- `src/modules/memory/application/extract.ts`
- `src/modules/memory/domain/extraction.ts`
- `src/modules/memory/index.ts`
- `src/modules/memory/server/crypto.server.ts`
- `src/modules/memory/server/memory-endpoint.server.ts`
- `src/modules/memory/server/store.server.ts`
- `src/types/pg.d.ts`
- `tests/unit/ft-memory.test.ts`

**Der PostgreSQL-Memory-Code ist im deployten Vercel-Quellstand belegt. In keinem lokalen Branch oder Worktree ist dieses Modul vorhanden.** Die Datei `store.server.ts` hat dort die UID `921207f8420a12b29a6b16106e912b30b439cd69`. MCP kürzt die Inhalte. Über den dokumentierten lesenden Vercel-API-Endpunkt v8 konnten anschließend alle sechs Moduldateien vollständig gelesen und gegen ihre SHA-1-UIDs bestätigt werden. Sie liegen ausschließlich zur Untersuchung in `/private/tmp/evi-phase0-source-read`, nicht in einem App-Arbeitsbaum.

Der Store enthält echte PostgreSQL-INSERT-/SELECT-/DELETE-Implementierungen für `evi_memory.memory_entry`, mit Owner-Digest in den Abfragen und Ablaufdatum beim Lesen. `crypto.server.ts` implementiert AES-256-GCM für Text und Titel mit Bindung an ID, Owner und Kategorie. Der Endpoint verwendet Invite-Authentifizierung und die Aktionen Extraktion, Liste und Löschen. Die Besitzzuordnung ist der Invite-Hash, kein Nutzerkonto. Folgerung aus Endpoint und Store: Geteilte Invite-Codes würden denselben Memory-Namensraum verwenden. Das belegt implementierten Backend-Code, keinen erfolgreichen Live-Datenfluss, keine sichere Isolation und keine Verschlüsselung aller Gespräche. **[UNGEPRÜFT]** Exakter ursprünglicher Commit, produktive Laufzeit und vollständiger Export der übrigen deployten Quellen.

Weitere Gegenproben: `git log --all --reflog -- src/modules/memory/` ist leer. `git fsck --full --no-reflogs --unreachable` findet 333 Trees und 239 Blobs, keinen unreferenzierten Commit. Die Trees enthalten keinen `memory`-Eintrag; keiner der Blobs passt zu einer deployten Quelldatei-UID. Das Archiv `/Users/Run/Developer/evi-v2.zip` hat 176.286 Einträge und keinen Modulpfad `src/modules/memory/`. Die Namenssuche in Developer, Desktop und Documents liefert keinen weiteren solchen Modulpfad. Ein vollständiger Inhaltsvergleich aller alten iCloud-Kopien bleibt wegen langsamer Zugriffe **[UNGEPRÜFT]**.

Daraus folgt keine eindeutige Commit-Herkunft. Belegt ist ein deployter Stand mit zusätzlichen Änderungen gegenüber allen untersuchten Branches. Eine Entstehung aus uncommittetem CLI-Code ist plausibel, aber nicht bewiesen.

### A3. CLAIM DEMO-1

`node scripts/status/agent-status.mjs` meldet im alten Hauptjournal weiterhin den CLAIM vom 24.10. um 18:17. Auf `demo/investor-2026-10` enthält `docs/agent-log.md` dagegen einen DEMO-1-DONE-Eintrag, eine Zeitkorrektur und den späteren Sicherungsnachweis. `1d3e5bc65ff55418b0b68da4122b319332a7d870` sichert die Implementierung; `ad5185142f0d7c9ebfc6dac76af30ad69edf08c0` dokumentiert die Sicherung.

Das ist **Branch-Drift im Journal**, kein belastbarer Hinweis auf gerade laufende DEMO-1-Arbeit. Der Review-CLAIM `DEMO-1-R` bleibt auf dem Demo1-Branch ohne Abschluss. Implementierung, Review und Produktfreigabe sind getrennte Zustände. Das lokale Demo1-Memory nutzt SecureStore und `memory-proposal`; es ist nicht das deployte PostgreSQL-Modul. Beleg: `git show 1d3e5bc:src/modules/conversation/domain/memory-context.ts` und dessen expliziter Demo-/Freigabehinweis.

### A4. Vorschlag zur Hauptlinie – NICHT umgesetzt

**Empfehlung: `9c1a697` als saubere Integrationsbasis.** Dieser Stand enthält die vollständigen 85 Mobile-Dateien im Git-Baum und den nachvollziehbaren FT-Kern. Er ist eine Ausgangsbasis, keine Releasefreigabe; seine bekannten Sicherheits- und Produktlücken aus der Bestandsaufnahme bleiben bestehen.

Reihenfolge nach deiner Freigabe:

1. Den jetzigen schmutzigen Arbeitsbaum einschließlich der Löschungen, der zwei Journalzeilen und der ausdrücklich ausgewählten ungetrackten Dokumente auf einem eigenen Sicherungs-Branch festhalten. Die Löschungen dabei als WIP dokumentieren, nicht zur Hauptlinie erklären.
2. `ad51851` und `1b865e7` als getrennte Demo-Stände erhalten. Sie sind bereits committet. Kein gegenseitiges Überschreiben der Mobile-Verzeichnisse.
3. Den vollständigen Vercel-Quellstand mit ausreichendem Lesezugriff exportieren, Hashes prüfen und separat sichern. Keine Rekonstruktion aus gekürzten Fragmenten.
4. Eine neue Integrationslinie auf `9c1a697` prüfen. Danach DEMO-1, DEMO-2 und PostgreSQL-Memory einzeln reviewen und nur ausdrücklich freigegebene Teile übernehmen. DEMO-1-R abschließen oder sauber neu zuordnen.
5. Erst nach Tests und dokumentierter Entscheidung den Default-Branch ändern. Ein `reset --hard`, ein pauschales `restore` und ein blindes Merge sind nicht Bestandteil dieses Vorschlags.

## B – Warteliste

### B1. H1: Entscheidung zur Serverberechtigung

| Lösung | Vorteile | Nachteile / Bewertung |
|---|---|---|
| Eigene DB-Rolle über serverseitiges `pg` | Nur sechs benötigte Funktionen. Kein Tabellenzugriff, kein RLS-Bypass, kein JWT-Signierschlüssel. Bestehende Mail-Orchestrierung bleibt erhalten. | Neue serverseitige DB-Zugangsdaten. Pooler und Zertifikatskette müssen bei der Aktivierung geprüft werden. **Empfohlen und vorbereitet.** |
| Supabase-Server-Key / `service_role` nur in Server Actions | Wenig Umbau; vorhandener Supabase-Client könnte bleiben. | Der Schlüssel umgeht RLS und ist wesentlich breiter als nötig. **Würde ausdrücklich von „die App nutzt nie service_role“ abweichen. Nicht gewählt.** |
| Tokens in der DB, Versand über private Outbox/Worker, keine Token-Rückgabe | Token-Ausstellung und Mailversand lassen sich klar kapseln; Browser erhält keinen Token. | Neue Queue-/Worker-Architektur, Versandwiederholungen und zusätzlicher Betrieb. Token-Erzeugung allein beweist noch keine Mailzustellung. Für diese Phase unnötig groß. Nicht umgesetzt. |

Die gewählte Lösung hält die bisherige `service_role`-Grenze ein. `waitlist_server` wird als `NOLOGIN`, ohne Superuser, Rollenverwaltung, DB-Erstellung, Replikation oder RLS-Bypass angelegt. Erst eine gesondert freigegebene Bereitstellung darf Login und Passwort setzen. Die Rolle wird nicht an `authenticator`, `anon` oder `authenticated` vergeben.

Der neue Adapter `src/lib/supabase/waitlist-rpc.server.ts` ist `server-only`. Er akzeptiert nur den vorgesehenen Rollennamen, sechs feste Funktionsnamen und feste Argumentnamen. Werte werden als SQL-Parameter gebunden. TLS-Zertifikatsprüfung ist zwingend; URL-Parameter dürfen sie nicht abschalten. Poolgröße ist zwei, Verbindungs- und Statement-Zeitlimits sind gesetzt. Fehler enthalten ausschließlich einen begrenzten Code, keine DB-Fehlermeldung. Die drei Server Actions verwenden diesen Adapter. Vorhandene Mail- und Reminder-Abläufe bleiben bestehen.

### B2. Erledigte Änderungen

| Befund | Vorbereitet | Beleg / Grenze |
|---|---|---|
| H1: öffentliche Token-Ausstellung | `PUBLIC`, `anon` und `authenticated` verlieren EXECUTE auf alle 13 Wartelistenfunktionen. Darin enthalten sind alle drei Request-Varianten und die Funktionen mit Empfänger-Rückgabe. | Neue Berechtigungsmigration; beide DB-Testläufe prüfen die Rechte. Produktiv noch nicht angewendet. |
| H2: Adressauskunft | Öffentliche Request-Aufrufe scheitern unabhängig vom Adresszustand mit SQLSTATE `42501`. Nur der Server erhält intern `send`, `throttled` oder `already_confirmed`; die normale Formularantwort ist in allen drei Fällen gleich. | Echte Rollenprüfung mit neuen, unbestätigten und bestätigten synthetischen Adressen; drei Action-Tests. Kein Nachweis konstanter Laufzeiten. Infrastruktur-/Mailfehler werden weiterhin als Fehler angezeigt. PostgREST-HTTP-Nachweis noch **[UNGEPRÜFT]**. |
| H3: Token in Analytics | Auf `/warteliste/bestaetigen` und `/warteliste/abmelden` wird das SDK beim Einstieg nicht einmal importiert. Bei interner Navigation wird eine bereits gestartete Instanz abgemeldet. `track()` prüft Route und Einwilligung vor und nach dem Laden. Automatisches Pageleave ist aus. | `analytics-provider.tsx`, `events.ts`; Tests für beide Routen trotz früherer Einwilligung und für interne Navigation. |
| H3: zusätzlicher Filter | `before_send` verwirft Events von Token-Routen. Er entfernt Query, Fragment und Zugangsdaten aus URL-/Referrer-Feldern, auch verschachtelt. Token-, Authorization- und Cookie-Felder werden entfernt. | `src/lib/analytics/privacy.ts`, `tests/analytics-privacy.test.tsx`. Originalevent bleibt unverändert. Browser-Netzwerkmitschnitt gegen echtes PostHog **[UNGEPRÜFT]**. |
| M2: Aufräum-RPC | EXECUTE auf `waitlist_delete_stale_unconfirmed()` für öffentliche Rollen entzogen. Auch die App-Serverrolle erhält es nicht. | Lokale tatsächliche Aufrufversuche werden abgewiesen. Der bestehende produktive Cron läuft als privilegierter Scheduler weiter; seine Konfiguration wurde nur gelesen. |
| Logs | DB-Fehlertexte und beliebige Exception-Meldungen aus den drei Actions entfernt. | `actions.ts`, `confirm.ts`, `unsubscribe.ts`; Adaptertest auf Unterdrückung privater Fehlermeldungen. |
| Scripts | `typecheck`: `next typegen && tsc --noEmit`; `test`: `vitest run`; `test:db`: lokale Integration. | `package.json`, `vitest.config.mts`, fünf Testdateien und zwei DB-Testskripte. |

### B3. Migrationen und Live-Abgleich

Nur Metadaten gelesen: Spalten, Constraints, Indizes, Trigger, Funktionsdefinitionen, ACLs, RLS/Policies, Migrationshistorie und der benannte Cron. Kein SELECT auf Wartelisteninhalte und kein produktiver RPC-Aufruf.

Live sind 24 Spalten, neun fachliche/Primärschlüssel-Constraints, sechs Indizes, ein Trigger und 13 Wartelistenfunktionen belegt. RLS ist an; es gibt keine Policy. `referral_source` und `waitlist_request_confirmation_with_referral` existieren live. Die Datenbankhistorie enthält trotzdem nur `20260904143725 / 0001_create_waitlist_signups` und `20260904143745 / 0002_waitlist_status`. Die neue Rolle existiert produktiv noch nicht. `anon` und `authenticated` haben außerdem kein CREATE-Recht im öffentlichen Schema. Der Retention-Cron ist aktiv, Zeitplan `17 3 * * *` UTC. Belege: Supabase-MCP-Katalogabfragen und `list_migrations`, 02.12.2026.

Neue Dateien, lokal per `supabase@3.5.0 migration new` erzeugt:

1. `supabase/migrations/20261202161921_phase0_live_waitlist_baseline.sql`: ergänzt fehlende Spalten/Constraints und übernimmt die 13 aktuellen Live-Funktionsdefinitionen einschließlich Referral sowie dessen Spaltenkommentar. Keine Datenrückfüllung. Keine Cron-Änderung. Öffentliche Default-EXECUTE-Rechte werden nicht neu eröffnet.
2. `supabase/migrations/20261202161923_phase0_waitlist_server_permissions.sql`: neue enge Serverrolle, sechs Freigaben, öffentliche Widerrufe einschließlich M2 und Entzug direkter Tabellenrechte für öffentliche Anwendungsrollen.
3. `supabase/tests/live-schema-2026-12-02.json`: reiner Katalog-Snapshot als Vergleichsgrundlage. Keine Nutzerdaten.

Die alten Dateien 0001–0006 wurden nicht verändert. **Nicht blind `supabase db push` oder die alten Migrationen erneut gegen Produktion ausführen.** Deren Versionsnummern passen nicht zur Live-Historie; ältere Migrationen enthalten auch Datenänderungen. Eine History-Reparatur ist weder vorgenommen noch freigegeben.

Getestet wurden eine frische Installation mit 0001–0006 und ein separat aufgebauter Nachbau des Live-Katalogs einschließlich der driftenden Rechte. Beide laufen durch die zwei neuen Migrationen. Geprüft werden 24 Spalten, neun Constraints, sechs Indizes, der Trigger, alle 13 exakten Funktionsdefinitionen, Rollenrechte und der echte TLS-Datenfluss.

**[UNGEPRÜFT] Supabase-Branch:** `list_branches` liefert keinen Branch. `create_branch` wurde vor Erstellung mit der Forderung nach einer Kostenbestätigungs-ID abgewiesen. Es wurde kein kostenpflichtiger Branch erstellt. Die lokale Prüfung nutzt PostgreSQL 18.6; Produktion nutzt PostgreSQL 17. Ein Test auf Supabase/PostgreSQL 17 einschließlich Pooler/PostgREST bleibt offen. Der lokale Test entspricht der im Auftrag ebenfalls erlaubten lokalen Variante, ersetzt diese Plattformprüfung aber nicht.

### B4. Umgebungsvariablen – ausschließlich Namen

Neu nötig: `WAITLIST_DATABASE_URL`. Optional für die vertrauenswürdige Zertifikatskette: `WAITLIST_DATABASE_CA`. Beide gehören ausschließlich in die Serverumgebung. Beide fehlen in der aktuell lesend erhaltenen Variablen-Metadatenliste von `evi-de`. Es wurde keine Variable gesetzt und keine Env-Datei oder entschlüsselter Secretwert abgerufen.

Weiter benötigt: `RESEND_API_KEY`, `WAITLIST_MAIL_FROM`, `WAITLIST_TOKEN_SECRET`; konfigurationsabhängig `NEXT_PUBLIC_SITE_URL`, `VERCEL_PROJECT_PRODUCTION_URL`, `NEXT_PUBLIC_POSTHOG_KEY`, `NEXT_PUBLIC_POSTHOG_HOST`, `ANTHROPIC_API_KEY`, `ANTHROPIC_MODEL`, `CRON_SECRET`. `SUPABASE_URL` und `SUPABASE_ANON_KEY` bleiben im unveränderten bisherigen Keep-alive-Probeclient; die drei Wartelisten-Actions nutzen sie nicht mehr.

Aktuelle Produktions-Metadaten nennen `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `CRON_SECRET`, `WAITLIST_TOKEN_SECRET`, `NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `WAITLIST_MAIL_FROM` und `ANTHROPIC_API_KEY`. Die PostHog-Variablen und `ANTHROPIC_MODEL` werden dort nicht genannt. Die Liste enthält außerdem bereits `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_SECRET_KEY`, `SUPABASE_JWT_SECRET`, `SUPABASE_PUBLISHABLE_KEY`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `POSTGRES_URL`, `POSTGRES_PRISMA_URL`, `POSTGRES_URL_NON_POOLING`, `POSTGRES_USER`, `POSTGRES_HOST`, `POSTGRES_PASSWORD`, `POSTGRES_DATABASE` und `OPENAI_API_KEY`. Ihre Existenz beweist keine Nutzung. Diese Phase führt keinen service_role-Key ein und verwendet keinen dieser breiten Datenbankzugänge. Der tatsächliche Variablen-Snapshot beim alten Build bleibt **[UNGEPRÜFT]**.

Die alte Prüfung `verify:waitlist` wurde nicht ausgeführt. Sie ist kein geeigneter Phase-0-Nachweis: Ihr Altfluss nutzt die bisherigen öffentlichen RPCs und enthält eine Zeilenabfrage. Für diese Phase wurden die neuen Tests genutzt.

### B5. Sicherheitsupdate und Tests

Prüfkopie: `/private/tmp/evi-phase0-landing`, ohne echte Env-Dateien. Die geprüften 21 Code-, Paket-, Test- und Migrationspfade wurden danach auf den neuen Landing-Branch übernommen. Vorhandene Zielinhalte wurden vor der Übernahme gegen HEAD geprüft. Build-Ausgaben und `node_modules` wurden nicht ins Repo kopiert.

| Prüfung | Ergebnis |
|---|---|
| Paketinstallation und `npm audit fix` | Grün. Installationshinweise zu nicht freigegebenen optionalen Install-Skripten; Build funktioniert. |
| Frisches `npm ci` mit aktualisiertem Lockfile | Grün. Danach Tests, Typecheck, Lint, Build und Audit erneut grün. |
| `npm audit --json`, vorher | 15: zwei kritisch, fünf hoch, sieben mittel, eine niedrig. |
| `npm audit --json`, nachher | **0 Schwachstellen**, einschließlich Entwicklungsabhängigkeiten. Momentaufnahme des Registry-Standes vom 02.12.2026. |
| `npm test` | **28/28**, fünf Dateien. Formulareingabe/Fehlerfokus, Honeypot, drei gleiche Normalantworten, Fehlerpfade, Bestätigung, Abmeldung, GET ohne Mutation, Analytics und Serveradapter. |
| `npm run test:db` | **Zwei Integrationsläufe grün**. Lokales PostgreSQL, echte Rollen und TLS; Anmeldung, Drosselung, Bestätigung, Wiederholung, Receipt und Abmeldung. Mailversand dabei nicht aufgerufen. |
| `npm run typecheck` | Grün, einschließlich `next typegen`. |
| `npm run lint` | Grün. |
| `npm run build` | Grün, Next.js 16.5.0, 16 Seiten erzeugt. Ohne echte Site-URL erscheint erwartbar der Hinweis auf localhost-Metadaten. |
| `git diff --check` | Grün. |
| Native App / Simulator | Nicht gestartet. In Block A wurde kein App-Code geändert. |

Wichtige Updates im Lockfile: Next und `eslint-config-next` 16.3.2 → 16.5.0; `cross-spawn` 7.0.6 → 7.1.2; `brace-expansion` 1.1.18 → 1.1.22; `js-yaml` 4.3.1 → 4.3.2; `sharp` 0.35.3 → 0.35.6; `source-map-js` 1.2.1 → 1.3.0; `zod` 4.4.3 → 4.6.7. Neu: `pg` 8.23.1 sowie die im Paketmanifest festgeschriebenen Testwerkzeuge.

Ausführliche lokale Nachweise: `/private/tmp/evi-phase0-{tests,typecheck,lint,build,db-tests,install}.log` und `/private/tmp/evi-phase0-audit-{before,after}.json`. Die neue Testkonfiguration und die DB-Skripte erlauben die Wiederholung. Die 868 vorbestehenden App-Dateien wurden zusätzlich gegen das SHA-256-Manifest der Bestandsaufnahme geprüft: **0 Änderungen, 0 fehlende Dateien gegenüber diesem Eingangssnapshot**. Die darin bereits fehlenden 85 Mobile-Dateien wurden dadurch nicht wiederhergestellt.

### B6. Zusätzliche Landing-Quellstandslücke

Der beauftragte Landing-Checkout steht auf `5cf9383`, ursprünglich `design/landing-v3`. Er nutzt Server Actions und hat keine Referral-Auswahl. Eine weitere lokale Git-Kopie liegt unter `/Users/Run/Documents/Codex/2026-10-09/referenced-chatgpt-conversation-this-is-an/work/project`. Dort ist HEAD `31fe7ae69514f1123fc86aa41310d50544f6a590`; die Referral-Migration `0007_waitlist_referral_source.sql` ist vorhanden und ihr Inhalt passt zur live gefundenen Referral-Funktion. Sie benutzt außerdem einen anderen Formular-/API-Aufbau. Diese Kopie wurde nicht geändert.

Der historische Pfad `/Users/Run/Documents/Dokumente – MacBook Air von Amir/evi-landingpage` ist ebenfalls vorhanden, HEAD `3f10d6fc398f55d6351a010a9aad4b5d33c5b3fb`. Weitere Git-/Inhaltsabfragen liefen dort in Timeouts. Sein vollständiger Arbeitsstand ist **[UNGEPRÜFT]**.

Ein später abgeschlossener lesender CLI-Aufruf konnte `evi-de` trotz des MCP-404 bestätigen: Projekt `prj_OB8CdCtmEKA3Wat46HWYwFcTTOXZ`, Git-Verknüpfung `run8686/Evi-Landing`, Produktionsbranch `main`. Aktuelles Produktionsziel ist `dpl_4aNeszoh7DUuSH8aDScVwLokdA5p`, READY, erstellt am 15.10.2026 um 07:49:30 UTC, Deployment-Region **`iad1`, USA**. Auch dieser Deploy enthält keine Git-Commit-Zuordnung.

Seine Quelldateiliste hat 152 Quelldateien. Gegen den beauftragten `design/landing-v3@5cf9383` sind 97 bytegleich, 13 verschieden und 42 nicht vorhanden. Gegen den lokalen v2-Branch sind es 103/7/42, gegen lokalen `main` 22/29/101. Es fehlen insbesondere `/api/waitlist`, `submit.server.ts`, Referral und eine größere statische Website-Fassung. Master-Kontext und FAQ-Modul sind dagegen bytegleich.

Entscheidend ist der öffentliche GET-Abgleich: `https://www.evi-health.eu/` und `/index.html` liefern jeweils exakt `public/index.html` aus diesem Deployment, 85.126 Bytes, SHA-1 `ab257c81ef54b8e791093ecde46f071888c83624`. `/datenschutz` liefert exakt dessen `public/datenschutz.html`, 9.958 Bytes, SHA-1 `8d283e4b968ea5a6952c642e81d014b30327d02d`. Die öffentliche Website ist somit nicht die Next-v3-Seite dieses Checkouts. **[UNGEPRÜFT]** Welcher lokale Commit den gesamten produktiven Stand vollständig enthält. Belege: lesende CLI-GETs auf Projekt, Deployment und Quelldateiliste; Datei-GETs mit Hash-Prüfung; öffentliche GETs ohne Formularübermittlung.

**Die neuen Fixes dürfen deshalb nicht durch einen unkontrollierten Deploy dieses älteren Checkouts aktiviert werden.** Vorher muss das aktuelle Landing-Deployment seinem vollständigen Quellstand zugeordnet werden. Die vorhandene Referral-Auswahl und der produktive `/api/waitlist`-Fluss dürfen dabei nicht verloren gehen. Die SQL-Baseline bildet Referral ab; sie stellt keine fehlende Frontend-Integration wieder her.

## C – Aussagen auf Website und im Produktfragen-Chat

Bewertet werden die tatsächlich ausgelieferten statischen Seiten, der beauftragte Next-v3-Checkout und der im Deployment bytegleich vorhandene Master-Kontext. „Stimmt“ bedeutet bei ausdrücklich geplanten Funktionen: Der Text stellt die Planung ehrlich dar, nicht dass die Funktion läuft. Grundlage für den Funktionsabgleich sind die Funktions- und Backend-Abschnitte der Bestandsaufnahme sowie die Ergänzungen in A. Keine der folgenden Textänderungen wurde eingespielt.

### C0. Tatsächlich öffentlich ausgelieferte Landingpage und FAQ

Fundstelle ist die in B6 per Hash bestätigte Datei `Vercel:evi-de/public/index.html`. Die FAQ-Texte wurden aus den zehn `question`-/`answer`-Literalen gelesen, ohne das Skript auszuführen. Die Datei enthält folgende relevanten Zusagen:

| Aussage / Abschnitt | Abgleich | Ehrlicher Vorschlag |
|---|---|---|
| Persönlicher Begleiter, Klarheit und nächster Schritt; „In Entwicklung“, später kleine Testwellen – Hero | **Stimmt als Zielbild.** Kein öffentlich freigegebenes Gesamtprodukt. | Entwicklungsstatus beibehalten; Arbeitgeber-Pilot und Grenzen konkret nennen. |
| „Für dich kostenlos. Heute und auch in Zukunft“; Finanzierung über Partner/Förderung offen – Hero, Mission, Formular, FAQ 3 | **Stimmt als Produktentscheidung.** Kein Nachweis gesicherter Finanzierung. | Offenheit über Finanzierung beibehalten. |
| Gedanken in eigenen Worten, evi fragt nach, sortiert und zeigt nächste Schritte – „So soll evi arbeiten“, FAQ 2 | **Teilweise.** FT-Textchat-Kern existiert; öffentlicher produktiver Zugang und Wirkung sind nicht belegt. | „Im geplanten Angebot soll evi … Derzeit ist nur ein begrenzter Prototyp vorhanden.“ |
| Inkognito, Memory aktiv, gespeicherter Gedanke, Gesprächsfortsetzung, Journal – Handyabbildung | **[MOCK].** Sichtbar als „Produktvorschau – beispielhafter Auszug“ bezeichnet. | Ergänzen: „Designentwurf. Nicht alle gezeigten Funktionen sind gebaut.“ |
| „Vor, während und nach professioneller Unterstützung bietet evi einen sicheren ersten Schritt“ | **Nicht als belegte Leistung haltbar.** Weder umfassende Versorgung noch Sicherheit/Wirkung nachgewiesen. | „Geplant ist Unterstützung bei der Orientierung. Umfang und Grenzen eines Piloten werden vor Nutzung beschrieben.“ |
| „evi ist deine erste Anlaufstelle“ vor Therapie | **Nicht als verfügbarer Dienst belegt.** | „evi soll künftig bei einer ersten Orientierung helfen. Bestehende fachliche Hilfsangebote bleiben direkt erreichbar.“ |
| „evi begleitet dich in der Therapie“, Besprochenes verstehen und vertiefen | **Stimmt nicht als vorhandene Funktion.** Kein freigegebener Therapiebegleitprozess. | „Eine ergänzende Unterstützung zwischen Terminen ist ein noch nicht verfügbares Konzept und wird fachlich geprüft.“ |
| „evi bleibt bei dir im Alltag“, Stabilisierung nach Therapie | **Stimmt nicht als belegte Nachsorgeleistung.** | „Eine spätere Unterstützung im Alltag ist geplant. Ein Nachsorgeangebot ist derzeit nicht verfügbar.“ |
| Bei höherem Bedarf menschliche/professionelle/Krisenhilfe priorisieren, keine Garantie – Hilfeblock und FAQ 6 | **Teilweise.** Safety-Prüfungen und statische Hilfe vorhanden; keine menschliche Übernahme oder Vermittlung. | „Der Prototyp kann Hinweise auf bestehende Hilfe geben. Es gibt keine garantierte Erkennung oder Übernahme.“ |
| „Mit Psycholog:innen und Therapeut:innen entwickelt“, von Anfang an beteiligt – Vertrauensabschnitt, FAQ 4 | **[UNGEPRÜFT].** Code belegt weder Personen, laufende Beteiligung noch fachliche Abnahme. | Beteiligung konkret belegen oder „Fachliche Prüfung und Verantwortlichkeiten sind vor dem Pilot festzulegen.“ |
| „Jede Antwort folgt festen Regeln und fachlichen Normen“, nicht generisch/zufällig – Vertrauensabschnitt, FAQ 4 | **Stimmt nicht als technische Garantie.** LLM-Antworten und Safety-Prüfungen garantieren keine fachlich korrekte Antwort. | „Wir entwickeln Regeln und Safety-Prüfungen. KI-Antworten können abweichen und Fehler enthalten.“ |
| Erwachsene ab 18, keine Erkrankung nötig – Zielgruppenabschnitt, FAQ 5 | **Stimmt als Zielgruppe**, nicht als verifizierte Alterskontrolle. | „Geplant für Erwachsene ab 18.“ |
| KI kann irren; kein Ersatz für Mensch, Therapie, Diagnose, Arzt oder Krisendienst – Grenzen, FAQ 6–8, Footer | **Stimmt als notwendige Begrenzung.** | Beibehalten; Hilfekontakte gesondert aktuell halten. In Phase 0 keine klinische Kontaktvalidierung. |
| App noch nicht öffentlich nutzbar; kostenlose Vormerkung – FAQ 1 | **Stimmt.** | Beibehalten. |
| Bestätigungsmail, spätere Testwelle, optionale Entwicklungsneuigkeiten – FAQ 9 und Formular | **Teilweise.** Implementiert; aktueller Versand und Reminder-Abbruch bleiben ungetestet. | Keine getestete Live-Mailkette behaupten, bis sie ausdrücklich geprüft werden darf. |
| E-Mail nötig, Vorname/Neuigkeiten optional, Referral mit „Keine Angabe“, keine Gesundheitsfelder – FAQ 10 und Formular | **Stimmt mit der sichtbaren Datenerfassung überein.** | Referral beim Quellstandsabgleich erhalten. |
| Sprache wie Telefon, Verschlüsselung, ausschließliches EU-Hosting, verfügbares Guide-/Therapeut:innen-Netz | **Keine entsprechende Funktionszusage in dieser statischen Landing-Fassung gefunden.** Die Erwähnung von Therapeut:innen betrifft angebliche Entwicklung und Therapiebegleitung, kein verfügbares Fachpersonen-Netz. | Keine solchen Zusagen ergänzen. Deutsch ist im Dokument als Sprache gesetzt; Audiofunktion fehlt. |

Die statische Seite ruft für die Warteliste `/api/waitlist` auf. Sie bindet `/_vercel/insights/script.js` ein. Die öffentliche Datenschutzerklärung beschreibt Vercel Web Analytics, nicht PostHog. Der Master-Satz „Statistik nur nach ausdrücklicher Zustimmung“ trifft damit nicht pauschal auf diese öffentliche Fassung zu: Der Analytics-Skripteintrag hat keine Einwilligungsbedingung. Das ist ein technischer Abgleich, keine Rechtsbewertung.

### C1. Im beauftragten Checkout geroutete Next-v3-Seite und FAQ

Die verkürzten Quellpfade dieser Tabelle beziehen sich auf `L:src/`.

| Aussage / Fundstelle | Abgleich | Ehrliche Fassung / Entscheidung |
|---|---|---|
| „Auf Deutsch“, „Ab 18 Jahren“ – `components/landing/facts-strip.tsx:9`; `features.tsx:17`; `lib/content/faq.ts:21` | **Stimmt nur teilweise.** Deutsche Texte und Prompts sind vorhanden. Eine verifizierte Altersprüfung fehlt. | „Geplant für Erwachsene ab 18. Der Prototyp ist auf Deutsch.“ |
| „Du schreibst, evi fragt nach“ – `features.tsx:15`, unter „Was evi für dich tun soll“ | **Stimmt nur teilweise.** FT-Textchat ist implementiert; der verlinkte `/frag-evi` ist nur Produktfragen-Chat. | „Persönliche Textgespräche sind in Entwicklung. Hier beantwortet die Vorschau Fragen zu evi.“ |
| Gedanken sortieren; nächster Schritt / Weg zu Hilfe – `features.tsx:28–33` | **Stimmt nur teilweise.** Gesprächskern und statische Hilfe existieren. Keine belegte Vermittlung oder garantierte Wirkung. | „evi soll beim Sortieren helfen und auf bestehende Hilfsangebote hinweisen. Eine Vermittlung ist noch nicht verfügbar.“ |
| Kostenlos heute und künftig, kein Abo – `hero.tsx:32`, `facts-strip.tsx:9`, `features.tsx:19`, FAQ `faq.ts:16` | **Stimmt als erklärte Produktentscheidung**, nicht als Finanzierungsnachweis. FAQ benennt die offene Finanzierung. | Arbeitgeberfinanzierung und fehlende Vertragsnachweise später ausdrücklich beschreiben; keine vorhandenen Partner behaupten. |
| App in Entwicklung, noch nicht öffentlich nutzbar – `faq.ts:11` | **Stimmt.** Prototypen sind keine freigegebene öffentliche App. | Beibehalten. |
| Guides, persönlicher Kontext und Erinnerungstagebuch noch nicht nutzbar; kein ständiger menschlicher Krisenübergang – `faq.ts:24–26` | **Stimmt für das verfügbare Gesamtprodukt.** Lokale Demo1-Funktionen und deployter Memory-Code ändern die fehlende Produktfreigabe nicht. | Beibehalten; Demo und Produkt weiterhin trennen. |
| Bestätigungsmail, mögliche Erinnerung, spätere Einladung und Abmeldung – `how-it-works.tsx:15–26`, `faq.ts:31`, `waitlist-form.tsx` | **Stimmt nur teilweise.** Code und DB-Abläufe vorhanden. Echter aktueller Mail-/Reminder-Erfolg wurde in Phase 0 nicht getestet. Kein automatischer Einladungsprozess belegt. | „Nach der Mailbestätigung merken wir dich vor. Einladungen erfolgen nach gesonderter Auswahl. Ein Termin ist offen.“ Mailversand erst nach Live-Nachweis als gesund melden. |
| „Jede Mail enthält eine Abmeldemöglichkeit“ – `faq.ts:31`; Datenschutz Z. 218–221 | **Stimmt nicht für jede Vorlage.** `mail/templates/confirmed-waitlist.ts` enthält keinen Abmeldelink. Bestätigungsanfrage und Erinnerung enthalten ihn. | „In der Bestätigungsanfrage und Erinnerung findest du einen Abmeldelink. Alternativ kontaktiere uns.“ Oder nach Freigabe den bestehenden Abmeldeweg auch in der Receipt-Mail ergänzen. |
| Keine Gesundheitsfelder; Angaben zum Datenschutz der späteren App noch nötig – `faq.ts:36` | **Stimmt.** Das Wartelistenformular fragt keine Gesundheitsdaten ab. | Beibehalten. Angaben zur Referral-Auswahl nach Quellstandsabgleich ergänzen. |
| Sprachgespräche / Verschlüsselung / ausschließliches EU-Hosting / Inkognito | **Keine entsprechende Funktionszusage in der gerouteten v3-Startseite oder FAQ gefunden.** `rg -ni 'verschlüss|encrypt|voice|sprachanruf|sprachgespräch|telefonieren|eu-host|eu hosting' src` liefert keinen technischen Produktclaim. | Keine falschen Zusagen erfinden. „Auf Deutsch“ ist keine Sprachgespräch-Funktion. Datenschutzangaben zu Dienstleistern separat prüfen, siehe C4. |

### C2. `src/lib/evi-chat/master-context.md`

| Aussage / Zeilen | Abgleich | Vorschlag bei Abweichung |
|---|---|---|
| Digitaler KI-Begleiter in Entwicklung; einordnen, verstehen, nächste Schritte – 10–48 | **Stimmt als Zielbild.** Kein Nachweis einer freigegebenen Gesamtfunktion. | „Geplant ist …“ auch bei den einzelnen Tätigkeiten verwenden. |
| Menschliche Beziehungen stärken; Kontakt zu Vertrauenspersonen vorbereiten – 52–83, 95–99 | **Stimmt nur teilweise.** Promptabsicht vorhanden; ein messbarer Effekt oder eigener Übergabeprozess fehlt. | „evi soll beim Vorbereiten eines Gesprächs mit einer Vertrauensperson helfen.“ |
| Passende Beratungs-/ärztliche/psychotherapeutische Stelle finden, Kontakt/Termin vorbereiten, zwischen Terminen begleiten – 100–106 | **Stimmt nicht als vorhandene Funktion.** Kein Vermittlungs-, Termin- oder Begleitservice belegt. | „Diese Orientierung und Vorbereitung sind geplant. Aktuell gibt es allgemeine Hilfelinks, keine Vermittlung oder Terminzusage.“ |
| Kritische Situationen: Reflexion zurückfahren, menschliche Hilfe priorisieren; Safety „noch nicht implementiert“ – 110–116 | **Stimmt nur teilweise.** Keine garantierte Erkennung ist richtig. Die Aussage „noch nicht implementiert“ unterschlägt den vorhandenen FT-Safety-Kern. | „Der App-Prototyp enthält Safety-Prüfungen. Ihr Einsatz im Pilot ist noch nicht freigegeben. Eine Krise wird nicht zuverlässig erkannt oder ausgeschlossen.“ |
| Persönlicher Kontext über Gespräche hinweg ausdrücklich geplant – 118–124 | **Stimmt als Verfügbarkeitsaussage.** Demo1 lokal und PostgreSQL-Code sind vorhanden, aber kein belegtes freigegebenes Gesamtprodukt. | Geplant-/Demo-Kennzeichnung behalten. |
| Erinnerungen anzeigen, einzeln korrigieren und löschen, kein unsichtbares Profil – 125–126 | **Stimmt als Planung**, nicht als verfügbare Produktleistung. Korrektur/gesamter Löschweg sind nicht vollständig belegt. | „Ein kontrollierbares Erinnerungstagebuch ist geplant. Umfang und Löschwege werden vor dem Pilot geprüft.“ |
| Zusammenfassungen längerer Gespräche – 127–128 | **Stimmt als Planung.** Kein nutzbarer produktiver Zusammenfassungsflow belegt. | Planung beibehalten. |
| Getrennte Chats und Inkognito ohne Memory-Lesen/-Schreiben – 129–130 | **Stimmt als Planung.** Im alten Mobile-Stand Attrappe; OFF/PAUSED der separaten Demo ist keine Gesamtproduktgarantie. | „Inkognito und getrennte Chats sind geplant und derzeit nicht als Produktfunktion verfügbar.“ |
| Gespräche werden nicht verkauft, nicht für Werbeprofile und nicht für allgemeines KI-Training genutzt – 132–133 | **Stimmt nur teilweise / [UNGEPRÜFT].** Kein solcher Weitergabecode gefunden; Provider-Verträge und Einstellungen sind damit nicht bewiesen. | „Diese Grenzen sind für den Pilot vorgesehen. Anbieterbedingungen und technische Einstellungen werden vor der Nutzung geprüft.“ |
| Guides: echte ausgewählte, geschulte Menschen; drei Qualifikationsgruppen; Supervision – 135–154 | **Stimmt als explizite Planung.** Kein Guide-Betrieb vorhanden. | „Geplant, noch nicht verfügbar“ beibehalten. Keine vorhandene Besetzung behaupten. |
| Guide-Matching nach Anliegen/Sprache/Erfahrung/Verfügbarkeit; echte Profile; ablehnen/wechseln – 156–160 | **Stimmt nicht im Präsens.** Kein Matching, Profil- oder Wechselprozess belegt. | „So könnte eine spätere Guide-Vermittlung aussehen. Sie ist noch nicht gebaut.“ |
| Zusammenfassung nur mit Zustimmung; Guide bekommt Chat/Memory nicht automatisch – 160–162 | **Stimmt als vorgesehene Grenze**, technisch mangels Guide-System noch nicht belegt. | „Für eine spätere Übergabe ist eine separate Zustimmung vorgesehen.“ |
| Guides sind keine Therapeut:innen, Ärzt:innen oder Krisenhotline; keine 24/7-Zusage – 164–168 | **Stimmt als Begrenzung des Konzepts.** Daraus folgt kein vorhandener Guide-Service. | Beibehalten. |
| Therapieplatzsuche: Anlaufstellen, Anfragen, Rückmeldungen, Dranbleiben – 170–185 | **Stimmt als klar nicht verfügbares Zielbild.** Keine Platz-, Wartezeit- oder Aufnahmegarantie ist richtig. | Als Planung behalten; Arbeitgeber-Pilot braucht zuerst vorhandene Hilfswege. |
| Keine Therapie/Diagnose/Notfallversorgung; keine Zusage menschlichen Mitlesens oder Kontaktaufnahme – 187–203 | **Stimmt als Produktgrenze.** Der vorhandene Code ist keine klinische Validierung. Statische Hilfeseite existiert. | Beibehalten. |
| Ab 18, Deutsch, kein gesicherter Funktionsumfang; Memory/Guides geplant; kein eigener Wirksamkeitsnachweis – 205–225 | **Stimmt als Zielgruppe und Einschränkung.** Altersprüfung und Einladungssystem sind nicht vollständig gebaut. | Als Zielgruppe formulieren; Arbeitgeber-Pilot ausdrücklich ergänzen. |
| „Mehr wird nicht abgefragt“ außer E-Mail/Vorname – 217–218, 229–230 | **Stimmt nicht vollständig.** Zusätzlich Marketing-Einwilligung und Herkunftsmetadaten; live existiert Referral. | „Pflicht ist die E-Mail-Adresse. Weitere optionale Angaben und Herkunftsdaten beschreibt das Formular samt Datenschutzhinweis.“ |
| Analytics erst mit Zustimmung; keine Formulareingaben in Statistik – 233–235 | **Stimmt nur teilweise im alten Stand.** Token-URLs konnten trotzdem an PostHog gelangen. Der Phase-0-Fix ist lokal geprüft, noch nicht live. | Nach Aktivierung ergänzen: „Auf Bestätigungs- und Abmeldeseiten läuft keine Analyse; URL-Parameter werden entfernt.“ |
| Vollständiges Impressum noch nicht veröffentlicht – 240–243 | **[UNGEPRÜFT]** Rechtliche Vollständigkeit; technisch ist eine Impressumsseite vorhanden. | „Anbieterangaben stehen im verlinkten Impressum.“ Keine Aussage zur rechtlichen Vollständigkeit ohne separate Prüfung. |
| Audioanrufe, Gesprächsverschlüsselung oder ausschließliches EU-Hosting | **Keine solche technische Zusage im Master-Kontext gefunden.** | Die Lücken aus der Bestandsaufnahme nicht mit vermeintlichen Website-Zitaten verwechseln. |

### C3. Weitere vorhandene, von der aktuellen Startseite nicht importierte Komponenten

Im beauftragten Checkout importiert `src/app/page.tsx` die `components/landing/*`. Die folgenden älteren `components/sections/*` sind dort nicht eingebunden. Im deployten Next-Quellstand werden dagegen unter anderem `SupportContinuum` und `LandingStory` importiert; ihre geprüften Texte sind bytegleich zu den lokalen Dateien. Öffentlich wird trotzdem die statische Fassung C0 ausgeliefert. Deshalb werden diese parallelen Texte gesondert erfasst.

| Fundstelle / Aussage | Abgleich und vorgeschlagene Fassung |
|---|---|
| `support-continuum.tsx:28–41`: Kontext, sichtbare/korrigierbare/löschbare Erinnerungen, Zusammenfassung, getrennte Chats und Inkognito | **Stimmt als ausdrücklich geplantes Konzept.** „Studium“ passt nicht zum aktuellen Arbeitgeber-Fokus. Vorschlag: „Arbeit und privater Alltag …“; Funktionen weiterhin als geplant bezeichnen. |
| `support-continuum.tsx:45–79`: fünf Guide-Aufgaben, drei Guide-Gruppen, selbst anfragen, Matching, echte Profile, Wechsel und Zusammenfassung mit Zustimmung | **Nur Planung.** Für alle Tätigkeiten „soll“/„geplant“ konsistent verwenden. Kein tatsächlich verfügbares Personal oder Routing. |
| `support-continuum.tsx:83–89,468–471`: keine Therapie-/Arzt-/Krisenhotline-/24/7-Rolle | **Stimmt als Grenze.** Beibehalten. |
| `support-continuum.tsx:112,135`: evi hört zu, fragt nach, sortiert und bereitet Kontakte vor | **Teilweise.** Textchat-Kern existiert; Produktzugang und Wirkung nicht belegt. „Im geplanten Angebot soll evi …“ |
| `support-continuum.tsx:156–171,185–191`: passende Fachhilfe finden, Anliegen, Kontakt und Termin vorbereiten, begleiten | **Nicht als vorhandener Service belegt.** „Geplant sind Hinweise auf bestehende Angebote und Hilfen bei der Kontaktvorbereitung. Noch keine Vermittlung.“ |
| `support-continuum.tsx:386–471`: Guides werden geplant, keine automatischen Chat-/Memory-Freigaben, Kapazitätsgrenzen | **Als Planung stimmig.** Matching und Schutzgrenzen sind noch nicht technisch nachgewiesen. |
| `support-continuum.tsx:494–510`: Begleitung der Therapieplatzsuche | **Planung, nicht vorhanden.** Keine Platz- oder Wartezeitversprechen ergänzen. |
| `full-circle.tsx:24–30,65–68`: Guides als menschliche Ebene, Hilfe bei Therapieplatzsuche | **Teilweise:** Ein Absatz sagt geplant; die Schritt-Karten klingen verfügbar. „Geplante menschliche Unterstützung; noch nicht verfügbar.“ |
| `full-circle.tsx:107–109`: Guides, langfristiges Memory und Tagebuch „gehören zu evi“, Verfügbarkeit in Einladung | **Irreführend ohne Planungshinweis.** „Diese Funktionen sind geplant. Einladungen nennen ausschließlich tatsächlich prüfbare Testfunktionen.“ |
| `landing-story.tsx:82–92`: Entwurfs-Handy mit Inkognito, Check-in, Memory aktiv und Gesprächsfortsetzung | **[MOCK].** Als Entwurf bezeichnet; kein Funktionsbeleg. Vorschlag sichtbarer Zusatz: „Designentwurf; angezeigte Funktionen sind teilweise noch nicht gebaut.“ |
| `trust.tsx:78–86`: andere sehen „Nichts davon. Keine einzelnen Chats, keine persönlichen Inhalte“ | **Nicht in dieser Allgemeinheit belegt.** Provider verarbeiten Nachrichten; Berechtigungs- und Betriebspfade sind nicht vollständig geprüft. „Arbeitgeber sollen keine individuellen Gespräche sehen. Die genaue Verarbeitung wird vor dem Pilot offengelegt.“ |
| `trust.tsx:93–96`: Safety-Entwicklung gemeinsam mit Psycholog:innen | **[UNGEPRÜFT]** durch Code und technische Bestandsaufnahme. „Das Safety-Framework ist in Entwicklung; fachliche Prüfung und Verantwortlichkeiten sind vor dem Pilot zu belegen.“ |
| `trust.tsx:10–15`, `trust-brief.tsx:10–16`, `why-evi.tsx:114`: kein Verkauf, keine Werbeprofile, kein allgemeines KI-Training; mit Psycholog:innen entwickelt | **Nur teilweise / [UNGEPRÜFT].** Die Datenverwendungsgrenzen sind ein Produktziel; Verträge und tatsächliche fachliche Beteiligung sind nicht durch Code bewiesen. „Diese Grenzen sind für den Pilot vorgesehen. Fachliche Beteiligung und Providerbedingungen werden vor Freigabe dokumentiert.“ |
| `next-step.tsx:70–77`: Fachhilfe finden und dranbleiben; im Akut-Kärtchen geplante Guides | **Nicht als vorhandener Vermittlungsservice belegt.** Die Nichtverfügbarkeit der Guides ist zwar genannt, die Akut-Zuordnung bleibt missverständlich. „Für akute Situationen verweisen wir direkt auf bestehende menschliche Krisenhilfe. Guides sind ein separates, noch nicht verfügbares Konzept.“ |

Für alle vorgeschlagenen Textkorrekturen gilt: **nicht eingespielt; Freigabe offen**. Die gegenwärtige Arbeitgeber-Ausrichtung ist außerdem weder im Hero noch im Master-Kontext klar erklärt. Eine generische KI-Begleiter-Positionierung ersetzt keine Arbeitgeber-Pilotbeschreibung.

### C4. Dienstleister, Region und Datenschutzerklärung

Dies ist ein technischer Inhaltsabgleich. Verträge, Rechtsgrundlagen und rechtliche Vollständigkeit wurden nicht bewertet. Nennung allein belegt keinen vorhandenen Vertrag.

| Anbieter / Daten | Region / belastbare Grenze | In Next-Erklärung / öffentlich ausgelieferter statischer Erklärung genannt? |
|---|---|---|
| Supabase: Warteliste und serverseitige Bestätigung | Projekt `lxaaebwcyknhhkjpafvr`: `eu-central-1`, Frankfurt laut Bestandsaufnahme. Der Schemaabgleich wurde aktuell per MCP durchgeführt. Anbieter-/Supportzugriffe sind damit nicht vollständig lokalisiert. | Ja / ja. Next Z. 135–142; statisch Abschnitt „Supabase (Datenbank)“, jeweils Frankfurt und möglicher Drittlandzugriff. |
| Resend: Empfänger, Mailinhalt, Bestätigungs-/Abmeldelinks | REST-Aufruf in `mail/send.server.ts`. Resend nennt Speicherung von Kundendaten in den USA; eine Versandregion wäre kein Nachweis ausschließlich europäischer Datenhaltung. [Offizielle Angabe](https://resend.com/security/gdpr). | Ja / ja. Next Z. 87–103; statisch „Resend (E-Mail-Versand)“. Aktuelle Account-/Reminder-Berechtigungen **[UNGEPRÜFT]**. |
| PostHog: Analytics im Next-Code | Code-Default EU-Endpunkt. EU-Cloud liegt laut [PostHog](https://posthog.com/docs/privacy/data-storage) in Frankfurt. Keine PostHog-Variablen in den aktuellen Projektmetadaten. Tatsächliche Aktivierung/Build-Konfiguration **[UNGEPRÜFT]**. | Ja / nein. Next Z. 182–208. Die öffentliche statische Fassung beschreibt stattdessen Vercel Web Analytics. |
| Anthropic: Produktfragen und mitgesendeter Verlauf | `evi-chat/anthropic-client.server.ts` ist im Deployment bytegleich vorhanden und nutzt die allgemeine Messages API. Keine Region ist im Code festgelegt. Workspace-Region **[UNGEPRÜFT]**. Regionale Optionen sind laut [Anbieter](https://platform.claude.com/docs/en/manage-claude/data-residency) möglich, hier aber nicht nachgewiesen. | Ja / nein. Next Z. 154–178. Die öffentlich ausgelieferte Erklärung erwähnt den weiterhin deployten Produktchat/Anthropic nicht. Tatsächliche Vertrags-/Accountregeln **[UNGEPRÜFT]**. |
| Vercel: Seitenabrufe, IP-/Requestdaten, Server Actions und API-Verarbeitung | App-Deployment `fra1`; Landing-Deployment **`iad1`, USA**, beide belegt. Das [CDN](https://vercel.com/docs/regions) ist global. | Ja / ja. Next Z. 42–56; statisch „Hosting und Server-Logfiles“. |
| Vercel Web Analytics: Nutzungsstatistik der statischen Landingpage | Skript auf der öffentlichen Seite belegt. Speicher-/Verarbeitungsregion der Analytics-Daten selbst **[UNGEPRÜFT]**; nicht mit der Funktionsregion gleichsetzen. | In lokaler Next-Erklärung nicht beschrieben / statisch ausdrücklich genannt. |
| Google Fonts: Verbindungs-Hinweis | Die statische Landingpage enthält `preconnect` auf Google Fonts. Schriftdateien sind lokal eingebunden. Ob der Browser tatsächlich eine Verbindung öffnet, wurde nicht mitgeschnitten. Datenregion **[UNGEPRÜFT]**. | In der statischen Erklärung nicht genannt. Keine Rechtsbewertung. |
| Mistral: persönlicher FT-Chat der App, nicht der Landing-Produktchat | App-Code bindet den EU-Endpunkt; tatsächliche Produktionskonfiguration/Verträge waren im Audit nicht vollständig belegt. | In beiden Landing-Erklärungen nicht genannt. Für einen App-Pilot braucht es eine passende eigene Beschreibung. |

`unpkg.com` erscheint nur in einer Ressourcen-Zuordnung auf lokale React-Dateien; daraus wurde kein externer Laufzeitabruf abgeleitet. `OPENAI_API_KEY` ist als Variable vorhanden; ein aktiver OpenAI-Aufruf ist damit nicht bewiesen. Diese beiden Namen werden deshalb nicht als nachgewiesene zusätzliche Datenverarbeitung ausgegeben.

Öffentliche GETs auf die Bestätigungs-/Abmelde-Ergebnisansichten ohne Token enthalten kein Vercel-Insights-Skript. Das ist ein HTML-Nachweis; ein vollständiger Browser-Netzwerktest mit echten Analytics-Konten wurde nicht durchgeführt.

Weitere Textabweichungen der Next-Fassung: Die Datenschutzerklärung verspricht automatische Löschung unbestätigter Anmeldungen nach 30 Tagen (Z. 123–130,226–227). Der aktive Cron stützt das, ein aktueller erfolgreicher Lauf wurde nicht anhand von Nutzerdaten geprüft. „Ein Klick“ lösche vollständig (Z. 218–221) ist ungenau: Erst die folgende POST-Bestätigung löscht die Wartelistenzeile. Provider-Mails, Provider-Logs und Sicherungskopien sind dadurch nicht als vollständig gelöscht belegt. Vorschlag: „Nach Bestätigung der Abmeldung löschen wir den Eintrag aus unserer Warteliste. Aufbewahrung bei Dienstleistern wird gesondert beschrieben.“

## Was auf Freigabe oder weitere Belege wartet

1. **Produktionsmigration und Zugangsdaten:** Noch nicht freigegeben oder ausgeführt. Zuerst aktueller Katalogvergleich, Test auf Supabase/PostgreSQL 17 und Pooler/PostgREST-Nachweis. Anschließend enges Login bereitstellen und `WAITLIST_DATABASE_URL`, gegebenenfalls `WAITLIST_DATABASE_CA`, ausschließlich serverseitig setzen. Keine produktiven Secrets in Migrationen oder Chat.
2. **Koordinierte Aktivierung:** Der alte anon-Servercode funktioniert nach Rechteentzug nicht weiter. Der neue Code funktioniert ohne neue Serverkonfiguration nicht. Migrationen, Credentials und späterer Release brauchen deshalb einen gemeinsam freigegebenen Ablauf. Ein Deploy bleibt ausdrücklich ausgeschlossen.
3. **Migrationshistorie:** Kein pauschales Nachspielen 0001–0006. Die Zuordnung alter Versionen und das Eintragen der neuen Migrationen müssen separat geplant und freigegeben werden.
4. **App-Hauptlinie und Sicherungs-Branches:** Nur Vorschlag A4. Kein Backup-Commit, Restore, Merge oder Default-Branch-Wechsel vorgenommen. Die sechs Memory-Moduldateien wurden vollständig gelesen; der vollständige Deployment-Export und seine versionierte Herkunft fehlen weiterhin.
5. **Landing-Hauptlinie:** Aktives Deployment dem vollständigen Quellstand zuordnen. Referral, API-Formular und vorhandene Integrationen erhalten. Den hier vorbereiteten Sicherheitspatch danach kontrolliert auf diesen Stand übertragen, falls er abweicht.
6. **Website-Texte:** Die Vorschläge in C sind nicht veröffentlicht oder in Produktdateien geändert. Formulierungen zu Vermittlung, Guides, Datenschutz und Arbeitgeber-Pilot brauchen deine inhaltliche Freigabe.
7. **Echter Mailfluss:** Versand, Bestätigungsreceipt und insbesondere automatische Reminder-Stornierung sind aktuell **[UNGEPRÜFT]**. Historische Notizen enthalten einen Resend-401-Befund; ein Unit-Mock behebt oder widerlegt ihn nicht. Kein Testkontakt wurde angelegt und keine Mail versandt.

## Offene Fragen an das Team

- Warum wurden die 85 Mobile-Dateien im Haupt-Checkout entfernt? Wer kann Absicht und Zeitpunkt belegen?
- Wo liegt der versionierte vollständige Quellstand des Deployments vom 28.10., und wer hat ihn erstellt? Wo ist die referenzierte Memory-SQL-Datei?
- Wird `9c1a697` als Integrationsbasis mit getrennten Sicherungen freigegeben? Wer übernimmt den offenen DEMO-1-R-Review?
- Welcher Commit enthält vollständig den nun belegten statischen Produktionsstand von `evi-de`? Soll dieser Stand oder die lokale Next-v3-Seite die künftige Landing-Hauptlinie werden?
- Soll die ausstehende kostenpflichtige Supabase-Branch-Prüfung erfolgen? Für welche Organisation und mit welcher Kostenfreigabe?
- Wird die enge Serverrolle anstelle eines `service_role`-Keys freigegeben? Wer verantwortet Credentials, Zertifikate und den koordinierten Aktivierungszeitpunkt?
- Welche Textvorschläge aus C werden übernommen? Wer bestätigt die tatsächlich vorgesehenen Arbeitgeber-/EAP-Hilfswege und die fachlich belegbaren Aussagen?

**Stopp vor Produktion:** Die Änderungen sind reviewbar auf den neuen Branches. Produktion, Migrationshistorie, Quellstands-Zusammenführung und Website-Aussagen wurden nicht umgestellt.
