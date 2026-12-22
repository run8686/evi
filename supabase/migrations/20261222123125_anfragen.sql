create table public.anfragen (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  einstieg      text not null check (einstieg in ('unternehmen','partner','forschung')),
  organisation  text not null check (char_length(organisation) between 1 and 200),
  art           text check (art in ('eap','psychosozial','kasse','versicherung','plattform','reha','hochschule','oeffentlich','sonstiges')),
  name          text not null check (char_length(name) between 1 and 120),
  email         text not null check (char_length(email) between 5 and 254),
  telefon       text check (telefon ~ '^[0-9 +]{0,40}$'),
  funktion      text not null check (funktion in ('gf','hr','bgm','betriebsmedizin','fuehrung','betriebsrat','innovation','bizdev','forschung','sonstiges')),
  groesse       text check (groesse in ('1-49','50-249','250-999','1000-4999','5000-9999','10000+','na')),
  bkk           text check (bkk in ('ja','nein','unklar')),
  bkk_name      text check (char_length(bkk_name) <= 120),
  interesse     text not null check (interesse in ('einfuehren','partnerschaft','einbinden','forschung','datenschutz','austausch')),
  nachricht     text check (char_length(nachricht) <= 2000),
  quelle        text check (char_length(quelle) <= 60),          -- z. B. '/unternehmen'
  status        text not null default 'neu' check (status in ('neu','in_bearbeitung','erledigt','spam')),
  constraint art_nur_partner check (art is null or einstieg = 'partner'),
  constraint bkk_nur_unternehmen check ((bkk is null and bkk_name is null) or einstieg = 'unternehmen'),
  constraint groesse_bei_unternehmen check (einstieg <> 'unternehmen' or groesse is not null)
);

alter table public.anfragen enable row level security;

-- Öffentlicher Schlüssel darf NUR einfügen, nie lesen, ändern oder löschen.
create policy "anfragen_insert_anon" on public.anfragen
  for insert to anon
  with check (status = 'neu');

-- Bewusst keine SELECT-, UPDATE- oder DELETE-Policy.
-- Lesen nur im Supabase-Dashboard (Tabelleneditor, nach status filtern).

create index anfragen_created_at_idx on public.anfragen (created_at desc);

-- Die Standardrechte des Projekts geben anon und authenticated alle Rechte auf
-- neue Tabellen, auch TRUNCATE, das RLS nicht abfängt. Deshalb nur Einfügen.
revoke all on public.anfragen from anon, authenticated;
grant insert on public.anfragen to anon;
