# evi Website

Website für **evi**, den KI-Begleiter für mentale Gesundheit: zehn Seiten für
Nutzer:innen, Unternehmen und Partner, mit einem Anfrageformular. Kein Tracking,
keine Cookies.

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS 4

---

## Schnellstart

```bash
npm ci
cp .env.example .env.local   # Werte eintragen, siehe unten
npm run dev                  # http://localhost:3000
```

| Befehl | Zweck |
| --- | --- |
| `npm run dev` | Entwicklungsserver |
| `npm run build` | Produktions-Build |
| `npm start` | Produktions-Server |
| `npm run lint` | ESLint |
| `npm run typecheck` | Routen-Typen erzeugen und TypeScript prüfen |
| `npm test` | Tests |
| `npm run test:db` | Wartelisten-Migrationen gegen PostgreSQL 17 prüfen |
| `npm run verify:waitlist` | Preflight für die bestehende Warteliste |

---

## Umgebungsvariablen

Vorlage und Erklärungen: `.env.example`.

| Variable | Wofür |
| --- | --- |
| `SUPABASE_URL`, `SUPABASE_ANON_KEY` | Anfragen speichern, Keep-Alive |
| `RESEND_API_KEY` | alle Mails |
| `ANFRAGE_EMPFAENGER` | Postfach des Teams für neue Anfragen |
| `ANFRAGE_ABSENDER` | Absender beider Anfrage-Mails, bei Resend bestätigte Domain |
| `CRON_SECRET` | schützt `/api/keep-alive`; ohne den Wert antwortet die Route 503 |
| `WAITLIST_*` | Bestätigen und Abmelden für bereits verschickte Links |
| `NEXT_PUBLIC_SITE_URL` | Basis-URL für Links in Mails und Vorschaubilder; auf Vercel optional |

Der Service-Role-Key wird nicht gebraucht und darf nicht ergänzt werden.

Kanonische Adressen und Sitemap zeigen immer auf `https://evi-health.eu`
(`src/lib/seiten.ts`).

---

## Aufbau

| Ort | Inhalt |
| --- | --- |
| `src/app/*/page.tsx` | eine Datei je Seite, Texte stehen direkt darin |
| `src/lib/seiten.ts` | Titel, Beschreibungen und Vorschaubilder aller Seiten |
| `src/app/globals.css` | Farben, Schriften und wiederkehrende Klassen |
| `src/components/ui` | Abschnitt, Knopf, Fragen, Listen, Symbole |
| `src/components/telefon` | Telefon-Ansichten; die Gespräche stehen in `gespraeche.ts` |
| `src/components/anfrage`, `src/lib/anfrage` | Formular, Prüfregeln, Mails |
| `public/vorschau` | Vorschaubilder 1200 × 630 |

---

## Anfrageformular

`/api/anfrage` prüft mit denselben Regeln wie der Browser
(`src/lib/anfrage/felder.ts`), speichert in `public.anfragen` und verschickt
zwei Mails: eine ans Team, eine Bestätigung an die anfragende Person.

- Erst speichern, dann mailen. Scheitert nur der Mailversand, bleibt die Anfrage
  erhalten, und der Fehler steht ohne Personendaten im Log.
- Spam: verstecktes Feld und mindestens drei Sekunden Ausfüllzeit. Bots bekommen
  dieselbe Antwort wie Menschen.
- Höchstens fünf Anfragen pro IP und Stunde, gezählt im Arbeitsspeicher der
  Instanz. Für eine harte Grenze zusätzlich eine Firewall-Regel in Vercel setzen.
- Der öffentliche Schlüssel darf nur einfügen. Gelesen wird im
  Supabase-Dashboard.

Migration: `supabase/migrations/20261221120000_anfragen.sql`.

---

## Bestehende Warteliste

Neue Anmeldungen gibt es auf der Website nicht mehr. `/warteliste/bestaetigen`
und `/warteliste/abmelden` bleiben, damit bereits verschickte Links
funktionieren. Die folgenden Abschnitte beschreiben diesen Bestand.

## Datenbank der Warteliste

Die Dateien in `supabase/migrations/` **in Reihenfolge** im Supabase-SQL-Editor
ausführen (oder via Supabase CLI):

| Migration | Legt an |
| --------- | ------- |
| `0001_create_waitlist_signups.sql` | Tabelle `waitlist_signups`, Unique-Index auf `lower(email)`, RLS mit **nur** einer INSERT-Policy für `anon` |
| `0002_waitlist_status.sql` | `status`, `confirmed_at`, `invited_at`, Index für den Einladungs-Workflow, Auto-Stempel für `invited_at`, verschärfte INSERT-Policy |
| `0003_waitlist_double_opt_in.sql` | Double-Opt-In: Token-Spalten, die drei RPC-Funktionen, Default `unconfirmed` — und **entzieht `anon` jeden direkten Tabellenzugriff** |
| `0004_waitlist_unsubscribe_and_retention.sql` | Abmelde-Funktion, Aufräumfunktion für unbestätigte Zeilen, `pg_cron`-Job (falls verfügbar) |
| `0005_waitlist_confirmation_receipt.sql` | Versendet nach erfolgreicher Bestätigung einmalig die transaktionale Mail „Du bist auf der Liste.“ und protokolliert ihre Annahme durch Resend |
| `0006_waitlist_confirmation_reminder.sql` | Plant nach der Anmeldung einmalig eine Erinnerung nach 24 Stunden und storniert sie bei rechtzeitiger Bestätigung |

Beide sind idempotent (`if not exists` / `drop … if exists`) und wurden lokal
gegen PostgreSQL 18 verifiziert, auch der Upgrade-Pfad auf eine bereits
befüllte Tabelle.

Es gibt absichtlich **keine** SELECT-Policy: Selbst mit dem öffentlichen Key
lässt sich die Warteliste nicht auslesen. Zum Lesen das Supabase-Dashboard
verwenden.

### Verkabelung prüfen

```bash
npx vercel env pull .env.local   # prüft die deployte Konfiguration statt einer lokalen
npm run verify:waitlist
```

Das Skript beantwortet die eine Frage, die vor dem Bewerben der Seite zählt:
**würde eine echte Anmeldung gespeichert?** Es prüft Erreichbarkeit, beide
Migrationen und dass sich die Liste mit dem öffentlichen Key nicht auslesen
lässt.

Es **schreibt nichts**. Beide Sonden verletzen absichtlich eine Regel, die die
Datenbank erzwingt — die Zeile entsteht also nie, interessant ist nur, *welche*
Regel gegriffen hat. Eine Sonde, die durchgeht, bedeutet, dass die Datenbank
nicht durchsetzt, was sie soll, und wird als Fehler gemeldet.

Gespeichert werden ausschließlich: E-Mail, optionaler Vorname, Zeitstempel,
Locale, UTM-Parameter, Referrer, der optionale Marketing-Consent und der
Bearbeitungsstatus. **Keine Gesundheitsdaten** — das Formular fragt nichts dazu,
und die Tabelle hat keine Spalte dafür. Auch keine Freitext-Spalte, in die so
etwas versehentlich geraten könnte. Das soll so bleiben.

---

## Double-Opt-In

Ab Migration 0003 ist eine abgeschickte Anmeldung noch keine Anmeldung. Ablauf:

1. Formular abgeschickt → Zeile mit `status = 'unconfirmed'` und einem
   Bestätigungs-Token, dann Versand der Mail.
2. Die Mail enthält einen Link auf `/warteliste/bestaetigen?token=…`.
3. Der Link **zeigt nur einen Button**. Erst dessen Absenden (POST) bestätigt.
4. Bestätigt → `confirmed_at` gesetzt, `status = 'pending'`, ab jetzt
   einladbar.
5. Danach verschickt Resend die Aufnahmebestätigung „Du bist auf der Liste.“.
   Die Version im Code entspricht der veröffentlichten Resend-Vorlage mit dem
   Alias `evi-early-access-confirmed`.

Wenn nach 24 Stunden noch keine Bestätigung vorliegt, verschickt Resend genau
eine Erinnerung mit demselben, insgesamt 7 Tage gültigen Link. Die Erinnerung
wird bereits bei der ersten Anmeldung zeitversetzt geplant. Sobald die Person
bestätigt, storniert die Server Action die geplante Resend-Mail. Dafür braucht
es weder einen zusätzlichen Cron-Job noch einen Service-Role-Key.

**Warum der Link nicht selbst bestätigt:** Outlook Safe Links, Firmen-Gateways
und Virenscanner rufen jede URL in einer eingehenden Mail ab, bevor der
Empfänger sie sieht. Ein Confirm-on-GET würde dadurch Anmeldungen bestätigen,
denen niemand zugestimmt hat — genau das, was Double-Opt-In verhindern soll.

**Warum es zwei Zeitstempel gibt:** `confirmation_sent_at` ist die Ausstellung
des Tokens (steuert den Ablauf nach 7 Tagen), `confirmation_delivered_at` die
Annahme durch den Mailanbieter (steuert die 5-Minuten-Sperre gegen erneuten
Versand). Wären es eine Spalte, würde ein fehlgeschlagener Versand die Sperre
starten: der Mensch versucht es erneut, bekommt „throttled" und damit den
Erfolgsbildschirm für eine Mail, die nie rausging.

**Keine Leseberechtigung, kein Service-Role-Key.** Bestätigen braucht Lookup
und Update, die App hat aber nur den Anon-Key. Beides läuft deshalb über
`security definer`-Funktionen, die ein einzelnes Statuswort zurückgeben und nie
eine Zeile. Nach 0003 hat `anon` **keinen** direkten Tabellenzugriff mehr —
weder lesend noch schreibend.

---

## Logo im Posteingang

Damit Gmail neben dem Absender das Maskottchen zeigt statt eines grauen Kreises,
braucht es **BIMI** — zwei DNS-Einträge, eine DMARC-Policy auf `quarantine` oder
`reject` und ein SVG im Profil *Tiny Portable/Secure*.

```bash
npm run verify:bimi
```

Prüft die Logodatei gegen die Formatregeln, die DMARC-Kette, SPF/DKIM und den
BIMI-Eintrag. Stand heute meldet es zwei offene Punkte: `_dmarc` wird noch von
IONOS verwaltet und steht auf `p=none`.

Der volle Ablauf inklusive der Kostenfrage — Gmail zeigt BIMI **nur mit
kostenpflichtigem VMC/CMC-Zertifikat** — steht in
`docs/runbook-logo-in-mailclients.md`.


## Keep-Alive-Cron

Free-Projekte bei Supabase pausieren nach etwa einer Woche ohne Anfragen. Die
Website liegt auf Vercel und läuft davon unabhängig weiter — die Datenbank
sieht also nur dann Verkehr, wenn sich jemand anmeldet. Genau die ruhige Phase
nach dem Start ist damit die, in der das Projekt pausiert, und die erste echte
Anmeldung danach ist die, die fehlschlägt.

`vercel.json` plant deshalb täglich um 06:00 UTC einen Aufruf von
`/api/keep-alive`. Die Route stellt eine Anfrage an die Datenbank, die durch RLS
abgewiesen wird und leer zurückkommt — sie **liest und schreibt nichts**, das
reicht aber als Aktivität.

Sie ist zugleich Monitoring: Eine Antwort außerhalb von 2xx erscheint im
Vercel-Cron-Log. Das ist der Unterschied zwischen „Anmeldepfad ist kaputt, ich
weiß es" und „seit zwei Wochen hat sich niemand angemeldet, warum eigentlich".

`CRON_SECRET` ist **Pflicht**. Vercel hängt den Wert als
`Authorization: Bearer …` an geplante Aufrufe. Fehlt die Variable, antwortet die
Route mit 503 und verweigert den Dienst, statt einen offenen Endpunkt
auszuliefern, den jeder gedrückt halten kann.

> Der Hobby-Plan von Vercel erlaubt tägliche Cron-Ausführungen. Für eine
> Wochengrenze ist täglich reichlich Puffer.

---

## Abmelden und Aufbewahrung

**Abmelden.** Jede Mail enthält einen Abmeldelink auf `/warteliste/abmelden`.
Der Link zeigt — wie die Bestätigung — nur einen Button; erst der POST löscht.
Gelöscht wird die **ganze Zeile**: Es gibt nichts zu behalten, und eine
Restliste von Menschen, die vergessen werden wollten, wäre ihr eigenes
Datenschutzproblem.

Der Abmelde-Token ist **nicht zufällig**, sondern aus `WAITLIST_TOKEN_SECRET`
und der Adresse abgeleitet. Sonst müsste er bei jedem erneuten Versand neu
erzeugt werden und der Link in jeder früheren Mail würde still kaputtgehen —
ein Abmeldelink, der jemandem „du stehst nicht auf der Liste" antwortet,
obwohl er darauf steht, ist schlimmer als keiner. **Ein Wechsel des Secrets
entwertet jeden je verschickten Abmeldelink.**

Der `List-Unsubscribe`-Header wird als URL gesetzt, bewusst **ohne**
`List-Unsubscribe-Post`: One-Click-Abmeldung nach RFC 8058 braucht einen
POST-Endpunkt, und einen anzukündigen, den es nicht gibt, wäre schlechter als
ihn nicht anzubieten. Vor dem ersten echten Newsletter-Versand muss er ergänzt
werden.

**Aufbewahrung.** `waitlist_delete_stale_unconfirmed()` löscht Zeilen mit
`status = 'unconfirmed'`, die älter als 30 Tage sind. Zeilen aus der Zeit vor
Double-Opt-In tragen `status = 'pending'` und bleiben davon unberührt.

Migration 0004 plant den Job über `pg_cron` (täglich 03:17 UTC), **sofern die
Extension aktiviert ist**. Ist sie es nicht, gibt die Migration einen Hinweis
aus und läuft trotzdem durch — dann passiert aber auch kein automatisches
Löschen. Aktivieren unter *Database → Extensions → pg_cron*, danach Migration
0004 erneut ausführen.

---

## Einladungen freischalten

Es gibt bewusst **kein eigenes Admin-Dashboard**. Der Supabase-Table-Editor ist
die Verwaltungsoberfläche — Begründung in
`docs/waitlist-go-live-plan.md`.

Statuswerte von `waitlist_signups.status`:

| Wert | Bedeutung |
| --- | --- |
| `unconfirmed` | Double-Opt-In-Mail verschickt, noch nicht bestätigt (ab Migration 0003) |
| `pending` | Auf der Liste, wartet auf eine Einladung |
| `invited` | Einladung verschickt |
| `joined` | Einladung angenommen und registriert |
| `declined` | Möchte nicht eingeladen werden |

**Workflow für eine Einladungswelle:**

1. Im Supabase-Table-Editor `waitlist_signups` öffnen.
2. Nach `status = 'pending'` filtern, nach `created_at` aufsteigend sortieren.
3. Die ältesten N Personen einladen (der Versand passiert nicht hier — die
   eigentlichen Alpha-Einladungen gehören nach evi-v2).
4. Bei diesen Zeilen `status` auf `invited` setzen. **`invited_at` nicht von
   Hand füllen** — ein Trigger stempelt den Zeitpunkt automatisch, sobald der
   Status auf `invited` wechselt. Ein von Hand gesetztes falsches Datum wäre
   schlimmer als keines, weil es entscheidet, wer schon kontaktiert wurde.
5. Wer sich registriert hat, wird auf `joined` gesetzt.

Der Anon-Key kann diese Felder nicht setzen: Die INSERT-Policy aus Migration
0002 akzeptiert nur Zeilen mit `status = 'pending'` und leeren
`confirmed_at`/`invited_at`. Diese Zustände setzt ausschließlich ein Mensch im
Dashboard.

Für eine Tabelle außerhalb von Supabase: **CSV-Export** im Table-Editor. Es gibt
bewusst keine Google-Sheets-Anbindung (das wäre ein zweiter
Auftragsverarbeiter für personenbezogene Daten und ein zweiter Ort, an dem die
Liste liegt).

---

## Inhalte

Texte stammen aus dem Website-Design. Keine neuen Aussagen, Zahlen, Logos oder
Zitate ohne Freigabe. Fragen ohne Antwort sind auf `/vertrauen` mit
`data-launch-blocker="true"` ausgeblendet.
