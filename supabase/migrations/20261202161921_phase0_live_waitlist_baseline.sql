-- Catalog-only snapshot from lxaaebwcyknhhkjpafvr, 2026-12-02. No rows read.
-- Reconciles legacy 0001..0006 with the live definitions, including referral.
-- Apply only with the following permissions migration and explicit approval.
-- No data backfill, history repair or cron change is performed here.

ALTER TABLE public.waitlist_signups ADD COLUMN IF NOT EXISTS "id" uuid DEFAULT gen_random_uuid() NOT NULL;
ALTER TABLE public.waitlist_signups ADD COLUMN IF NOT EXISTS "email" text NOT NULL;
ALTER TABLE public.waitlist_signups ADD COLUMN IF NOT EXISTS "first_name" text;
ALTER TABLE public.waitlist_signups ADD COLUMN IF NOT EXISTS "created_at" timestamp with time zone DEFAULT now() NOT NULL;
ALTER TABLE public.waitlist_signups ADD COLUMN IF NOT EXISTS "locale" text;
ALTER TABLE public.waitlist_signups ADD COLUMN IF NOT EXISTS "utm_source" text;
ALTER TABLE public.waitlist_signups ADD COLUMN IF NOT EXISTS "utm_medium" text;
ALTER TABLE public.waitlist_signups ADD COLUMN IF NOT EXISTS "utm_campaign" text;
ALTER TABLE public.waitlist_signups ADD COLUMN IF NOT EXISTS "utm_content" text;
ALTER TABLE public.waitlist_signups ADD COLUMN IF NOT EXISTS "utm_term" text;
ALTER TABLE public.waitlist_signups ADD COLUMN IF NOT EXISTS "referrer" text;
ALTER TABLE public.waitlist_signups ADD COLUMN IF NOT EXISTS "marketing_consent" boolean DEFAULT false NOT NULL;
ALTER TABLE public.waitlist_signups ADD COLUMN IF NOT EXISTS "status" text DEFAULT 'unconfirmed'::text NOT NULL;
ALTER TABLE public.waitlist_signups ADD COLUMN IF NOT EXISTS "confirmed_at" timestamp with time zone;
ALTER TABLE public.waitlist_signups ADD COLUMN IF NOT EXISTS "invited_at" timestamp with time zone;
ALTER TABLE public.waitlist_signups ADD COLUMN IF NOT EXISTS "confirmation_token_hash" text;
ALTER TABLE public.waitlist_signups ADD COLUMN IF NOT EXISTS "confirmation_sent_at" timestamp with time zone;
ALTER TABLE public.waitlist_signups ADD COLUMN IF NOT EXISTS "confirmation_delivered_at" timestamp with time zone;
ALTER TABLE public.waitlist_signups ADD COLUMN IF NOT EXISTS "unsubscribe_token_hash" text;
ALTER TABLE public.waitlist_signups ADD COLUMN IF NOT EXISTS "confirmation_receipt_delivered_at" timestamp with time zone;
ALTER TABLE public.waitlist_signups ADD COLUMN IF NOT EXISTS "confirmation_reminder_email_id" text;
ALTER TABLE public.waitlist_signups ADD COLUMN IF NOT EXISTS "confirmation_reminder_scheduled_at" timestamp with time zone;
ALTER TABLE public.waitlist_signups ADD COLUMN IF NOT EXISTS "confirmation_reminder_cancelled_at" timestamp with time zone;
ALTER TABLE public.waitlist_signups ADD COLUMN IF NOT EXISTS "referral_source" text;

DO $baseline$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_catalog.pg_constraint WHERE conrelid='public.waitlist_signups'::regclass AND conname='waitlist_signups_confirmation_token_hash_shape') THEN
    ALTER TABLE public.waitlist_signups ADD CONSTRAINT waitlist_signups_confirmation_token_hash_shape CHECK (((confirmation_token_hash IS NULL) OR (confirmation_token_hash ~ '^[0-9a-f]{64}$'::text)));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_catalog.pg_constraint WHERE conrelid='public.waitlist_signups'::regclass AND conname='waitlist_signups_email_length') THEN
    ALTER TABLE public.waitlist_signups ADD CONSTRAINT waitlist_signups_email_length CHECK (((char_length(email) >= 3) AND (char_length(email) <= 254)));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_catalog.pg_constraint WHERE conrelid='public.waitlist_signups'::regclass AND conname='waitlist_signups_email_shape') THEN
    ALTER TABLE public.waitlist_signups ADD CONSTRAINT waitlist_signups_email_shape CHECK ((POSITION(('@'::text) IN (email)) > 1));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_catalog.pg_constraint WHERE conrelid='public.waitlist_signups'::regclass AND conname='waitlist_signups_first_name_length') THEN
    ALTER TABLE public.waitlist_signups ADD CONSTRAINT waitlist_signups_first_name_length CHECK (((first_name IS NULL) OR ((char_length(first_name) >= 1) AND (char_length(first_name) <= 80))));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_catalog.pg_constraint WHERE conrelid='public.waitlist_signups'::regclass AND conname='waitlist_signups_pkey') THEN
    ALTER TABLE public.waitlist_signups ADD CONSTRAINT waitlist_signups_pkey PRIMARY KEY (id);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_catalog.pg_constraint WHERE conrelid='public.waitlist_signups'::regclass AND conname='waitlist_signups_referral_source_allowed') THEN
    ALTER TABLE public.waitlist_signups ADD CONSTRAINT waitlist_signups_referral_source_allowed CHECK (((referral_source IS NULL) OR (referral_source = ANY (ARRAY['instagram'::text, 'tiktok'::text, 'social_other'::text, 'search'::text, 'friends_family'::text, 'university'::text, 'event'::text, 'other'::text, 'prefer_not_to_say'::text]))));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_catalog.pg_constraint WHERE conrelid='public.waitlist_signups'::regclass AND conname='waitlist_signups_reminder_email_id_length') THEN
    ALTER TABLE public.waitlist_signups ADD CONSTRAINT waitlist_signups_reminder_email_id_length CHECK (((confirmation_reminder_email_id IS NULL) OR ((char_length(confirmation_reminder_email_id) >= 1) AND (char_length(confirmation_reminder_email_id) <= 200))));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_catalog.pg_constraint WHERE conrelid='public.waitlist_signups'::regclass AND conname='waitlist_signups_status_check') THEN
    ALTER TABLE public.waitlist_signups ADD CONSTRAINT waitlist_signups_status_check CHECK ((status = ANY (ARRAY['unconfirmed'::text, 'pending'::text, 'invited'::text, 'joined'::text, 'declined'::text])));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_catalog.pg_constraint WHERE conrelid='public.waitlist_signups'::regclass AND conname='waitlist_signups_unsubscribe_token_hash_shape') THEN
    ALTER TABLE public.waitlist_signups ADD CONSTRAINT waitlist_signups_unsubscribe_token_hash_shape CHECK (((unsubscribe_token_hash IS NULL) OR (unsubscribe_token_hash ~ '^[0-9a-f]{64}$'::text)));
  END IF;
END;
$baseline$;

CREATE OR REPLACE FUNCTION public.waitlist_confirm(p_token_hash text)
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_catalog'
AS $function$
declare
  v_row public.waitlist_signups%rowtype;
begin
  if p_token_hash is null or p_token_hash !~ '^[0-9a-f]{64}$' then
    return 'invalid';
  end if;

  select * into v_row
  from public.waitlist_signups
  where confirmation_token_hash = p_token_hash;

  if not found then
    return 'invalid';
  end if;

  -- The token is deliberately NOT cleared on confirmation. People click the
  -- button twice, reload the page, or open the mail again on another device.
  -- Clearing it would turn every one of those into "invalid link", which reads
  -- as "something went wrong" to someone who did everything right. A token on a
  -- confirmed row can do nothing except produce this answer.
  if v_row.confirmed_at is not null then
    return 'already';
  end if;

  if v_row.confirmation_sent_at is null
     or v_row.confirmation_sent_at < now() - interval '7 days' then
    return 'expired';
  end if;

  update public.waitlist_signups
  set confirmed_at = now(),
      status = 'pending'
  where id = v_row.id;

  return 'confirmed';
end;
$function$;


CREATE OR REPLACE FUNCTION public.waitlist_confirm_with_receipt(p_token_hash text)
 RETURNS TABLE(result text, recipient_email text, should_send_receipt boolean)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_catalog'
AS $function$
declare
  v_row public.waitlist_signups%rowtype;
begin
  if p_token_hash is null or p_token_hash !~ '^[0-9a-f]{64}$' then
    return query select 'invalid'::text, null::text, false;
    return;
  end if;

  select * into v_row
  from public.waitlist_signups
  where confirmation_token_hash = p_token_hash
  for update;

  if not found then
    return query select 'invalid'::text, null::text, false;
    return;
  end if;

  if v_row.confirmed_at is not null then
    return query
      select
        'already'::text,
        case
          when v_row.confirmation_receipt_delivered_at is null
            then v_row.email
          else null::text
        end,
        v_row.confirmation_receipt_delivered_at is null;
    return;
  end if;

  if v_row.confirmation_sent_at is null
     or v_row.confirmation_sent_at < now() - interval '7 days' then
    return query select 'expired'::text, null::text, false;
    return;
  end if;

  update public.waitlist_signups
  set confirmed_at = now(),
      status = 'pending'
  where id = v_row.id;

  return query select 'confirmed'::text, v_row.email, true;
end;
$function$;


CREATE OR REPLACE FUNCTION public.waitlist_confirm_with_receipt_v2(p_token_hash text)
 RETURNS TABLE(result text, recipient_email text, should_send_receipt boolean, reminder_email_id text)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_catalog'
AS $function$
declare
  v_row public.waitlist_signups%rowtype;
begin
  if p_token_hash is null or p_token_hash !~ '^[0-9a-f]{64}$' then
    return query select 'invalid'::text, null::text, false, null::text;
    return;
  end if;

  select * into v_row
  from public.waitlist_signups
  where confirmation_token_hash = p_token_hash
  for update;

  if not found then
    return query select 'invalid'::text, null::text, false, null::text;
    return;
  end if;

  if v_row.confirmed_at is not null then
    return query
      select
        'already'::text,
        case
          when v_row.confirmation_receipt_delivered_at is null
            then v_row.email
          else null::text
        end,
        v_row.confirmation_receipt_delivered_at is null,
        case
          when v_row.confirmation_reminder_cancelled_at is null
            then v_row.confirmation_reminder_email_id
          else null::text
        end;
    return;
  end if;

  if v_row.confirmation_sent_at is null
     or v_row.confirmation_sent_at < now() - interval '7 days' then
    return query select 'expired'::text, null::text, false, null::text;
    return;
  end if;

  update public.waitlist_signups
  set confirmed_at = now(),
      status = 'pending'
  where id = v_row.id;

  return query
    select
      'confirmed'::text,
      v_row.email,
      true,
      case
        when v_row.confirmation_reminder_cancelled_at is null
          then v_row.confirmation_reminder_email_id
        else null::text
      end;
end;
$function$;


CREATE OR REPLACE FUNCTION public.waitlist_delete_stale_unconfirmed()
 RETURNS integer
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_catalog'
AS $function$
declare
  v_deleted integer;
begin
  -- Only 'unconfirmed'. Rows created before double opt-in existed carry
  -- status 'pending' with confirmed_at still null (see 0003) -- those are real
  -- signups made under the old flow and must survive this.
  delete from public.waitlist_signups
  where status = 'unconfirmed'
    and created_at < now() - interval '30 days';

  get diagnostics v_deleted = row_count;
  return v_deleted;
end;
$function$;


CREATE OR REPLACE FUNCTION public.waitlist_mark_confirmation_delivered(p_token_hash text)
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_catalog'
AS $function$
begin
  if p_token_hash is null or p_token_hash !~ '^[0-9a-f]{64}$' then
    return 'invalid';
  end if;

  update public.waitlist_signups
  set confirmation_delivered_at = now()
  where confirmation_token_hash = p_token_hash
    and confirmed_at is null;

  if not found then
    return 'invalid';
  end if;

  return 'recorded';
end;
$function$;


CREATE OR REPLACE FUNCTION public.waitlist_mark_confirmation_delivery(p_token_hash text, p_reminder_email_id text, p_reminder_scheduled_at timestamp with time zone)
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_catalog'
AS $function$
begin
  if p_token_hash is null or p_token_hash !~ '^[0-9a-f]{64}$' then
    return 'invalid';
  end if;

  if (p_reminder_email_id is null) <> (p_reminder_scheduled_at is null)
     or (p_reminder_email_id is not null
         and char_length(p_reminder_email_id) not between 1 and 200) then
    return 'invalid';
  end if;

  update public.waitlist_signups
  set confirmation_delivered_at = now(),
      confirmation_reminder_email_id = p_reminder_email_id,
      confirmation_reminder_scheduled_at = p_reminder_scheduled_at,
      confirmation_reminder_cancelled_at = null
  where confirmation_token_hash = p_token_hash
    and confirmed_at is null;

  if found then return 'recorded'; end if;
  return 'invalid';
end;
$function$;


CREATE OR REPLACE FUNCTION public.waitlist_mark_receipt_delivered(p_token_hash text)
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_catalog'
AS $function$
begin
  if p_token_hash is null or p_token_hash !~ '^[0-9a-f]{64}$' then
    return 'invalid';
  end if;

  update public.waitlist_signups
  set confirmation_receipt_delivered_at = now()
  where confirmation_token_hash = p_token_hash
    and confirmed_at is not null
    and confirmation_receipt_delivered_at is null;

  if found then
    return 'recorded';
  end if;

  if exists (
    select 1
    from public.waitlist_signups
    where confirmation_token_hash = p_token_hash
      and confirmation_receipt_delivered_at is not null
  ) then
    return 'already';
  end if;

  return 'invalid';
end;
$function$;


CREATE OR REPLACE FUNCTION public.waitlist_mark_reminder_cancelled(p_token_hash text, p_reminder_email_id text)
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_catalog'
AS $function$
begin
  if p_token_hash is null or p_token_hash !~ '^[0-9a-f]{64}$'
     or p_reminder_email_id is null
     or char_length(p_reminder_email_id) not between 1 and 200 then
    return 'invalid';
  end if;

  update public.waitlist_signups
  set confirmation_reminder_cancelled_at = now()
  where confirmation_token_hash = p_token_hash
    and confirmation_reminder_email_id = p_reminder_email_id
    and confirmed_at is not null
    and confirmation_reminder_cancelled_at is null;

  if found then return 'recorded'; end if;

  if exists (
    select 1
    from public.waitlist_signups
    where confirmation_token_hash = p_token_hash
      and confirmation_reminder_email_id = p_reminder_email_id
      and confirmation_reminder_cancelled_at is not null
  ) then
    return 'already';
  end if;

  return 'invalid';
end;
$function$;


CREATE OR REPLACE FUNCTION public.waitlist_request_confirmation(p_email text, p_first_name text, p_locale text, p_utm_source text, p_utm_medium text, p_utm_campaign text, p_utm_content text, p_utm_term text, p_referrer text, p_marketing_consent boolean, p_confirmation_token_hash text, p_unsubscribe_token_hash text)
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_catalog'
AS $function$
declare
  v_row public.waitlist_signups%rowtype;
begin
  select * into v_row
  from public.waitlist_signups
  where lower(email) = lower(p_email);

  if not found then
    insert into public.waitlist_signups (
      email, first_name, locale,
      utm_source, utm_medium, utm_campaign, utm_content, utm_term, referrer,
      marketing_consent, status,
      confirmation_token_hash, confirmation_sent_at, unsubscribe_token_hash
    ) values (
      lower(p_email), p_first_name, p_locale,
      p_utm_source, p_utm_medium, p_utm_campaign, p_utm_content, p_utm_term, p_referrer,
      coalesce(p_marketing_consent, false), 'unconfirmed',
      p_confirmation_token_hash, now(), p_unsubscribe_token_hash
    );
    return 'send';
  end if;

  -- Already on the list for good. Sending another confirmation would be noise,
  -- and the caller must not learn that this address is registered.
  if v_row.confirmed_at is not null then
    return 'already_confirmed';
  end if;

  -- Someone hammering the form must not be able to use it to mail-bomb an
  -- address they do not own. Throttling on *delivered*, not on issued: if the
  -- last send failed, the person must be able to try again at once.
  if v_row.confirmation_delivered_at is not null
     and v_row.confirmation_delivered_at > now() - interval '5 minutes' then
    return 'throttled';
  end if;

  -- Still unconfirmed: replace the token and send again. The old link dies here.
  update public.waitlist_signups
  set confirmation_token_hash = p_confirmation_token_hash,
      confirmation_sent_at = now(),
      unsubscribe_token_hash = coalesce(unsubscribe_token_hash, p_unsubscribe_token_hash),
      first_name = coalesce(p_first_name, first_name),
      marketing_consent = coalesce(p_marketing_consent, marketing_consent)
  where id = v_row.id;

  return 'send';
end;
$function$;


CREATE OR REPLACE FUNCTION public.waitlist_request_confirmation_with_referral(p_email text, p_first_name text, p_locale text, p_utm_source text, p_utm_medium text, p_utm_campaign text, p_utm_content text, p_utm_term text, p_referrer text, p_marketing_consent boolean, p_confirmation_token_hash text, p_unsubscribe_token_hash text, p_referral_source text)
 RETURNS TABLE(result text, previous_reminder_email_id text)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  v_request record;
begin
  if p_referral_source is null or p_referral_source not in (
    'instagram', 'tiktok', 'social_other', 'search', 'friends_family',
    'university', 'event', 'other', 'prefer_not_to_say'
  ) then
    raise exception 'Invalid referral source' using errcode = '23514';
  end if;

  select * into v_request
  from public.waitlist_request_confirmation_with_reminder(
    p_email, p_first_name, p_locale,
    p_utm_source, p_utm_medium, p_utm_campaign, p_utm_content, p_utm_term,
    p_referrer, p_marketing_consent,
    p_confirmation_token_hash, p_unsubscribe_token_hash
  );

  -- The existing function holds the row lock until this transaction ends.
  -- Only the current unconfirmed attempt may record its first discovery channel.
  -- Repeated/confirmed signups cannot change an existing answer.
  if v_request.result = 'send' then
    update public.waitlist_signups
    set referral_source = coalesce(referral_source, p_referral_source)
    where lower(email) = lower(p_email)
      and confirmation_token_hash = p_confirmation_token_hash
      and confirmed_at is null;
  end if;

  return query select v_request.result::text, v_request.previous_reminder_email_id::text;
end;
$function$;


CREATE OR REPLACE FUNCTION public.waitlist_request_confirmation_with_reminder(p_email text, p_first_name text, p_locale text, p_utm_source text, p_utm_medium text, p_utm_campaign text, p_utm_content text, p_utm_term text, p_referrer text, p_marketing_consent boolean, p_confirmation_token_hash text, p_unsubscribe_token_hash text)
 RETURNS TABLE(result text, previous_reminder_email_id text)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_catalog'
AS $function$
declare
  v_row public.waitlist_signups%rowtype;
  v_previous_reminder_id text;
begin
  select * into v_row
  from public.waitlist_signups
  where lower(email) = lower(p_email)
  for update;

  if not found then
    insert into public.waitlist_signups (
      email, first_name, locale,
      utm_source, utm_medium, utm_campaign, utm_content, utm_term, referrer,
      marketing_consent, status,
      confirmation_token_hash, confirmation_sent_at, unsubscribe_token_hash
    ) values (
      lower(p_email), p_first_name, p_locale,
      p_utm_source, p_utm_medium, p_utm_campaign, p_utm_content, p_utm_term, p_referrer,
      coalesce(p_marketing_consent, false), 'unconfirmed',
      p_confirmation_token_hash, now(), p_unsubscribe_token_hash
    );
    return query select 'send'::text, null::text;
    return;
  end if;

  if v_row.confirmed_at is not null then
    return query
      select
        'already_confirmed'::text,
        case
          when v_row.confirmation_reminder_cancelled_at is null
            then v_row.confirmation_reminder_email_id
          else null::text
        end;
    return;
  end if;

  if v_row.confirmation_delivered_at is not null
     and v_row.confirmation_delivered_at > now() - interval '5 minutes' then
    return query select 'throttled'::text, null::text;
    return;
  end if;

  if v_row.confirmation_reminder_cancelled_at is null then
    v_previous_reminder_id := v_row.confirmation_reminder_email_id;
  end if;

  update public.waitlist_signups
  set confirmation_token_hash = p_confirmation_token_hash,
      confirmation_sent_at = now(),
      confirmation_delivered_at = null,
      unsubscribe_token_hash = coalesce(unsubscribe_token_hash, p_unsubscribe_token_hash),
      first_name = coalesce(p_first_name, first_name),
      marketing_consent = coalesce(p_marketing_consent, marketing_consent),
      confirmation_reminder_email_id = null,
      confirmation_reminder_scheduled_at = null,
      confirmation_reminder_cancelled_at = null
  where id = v_row.id;

  return query select 'send'::text, v_previous_reminder_id;
end;
$function$;


CREATE OR REPLACE FUNCTION public.waitlist_stamp_invited_at()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO 'pg_catalog'
AS $function$
begin
  if new.status = 'invited' and new.invited_at is null then
    new.invited_at := now();
  end if;
  return new;
end;
$function$;


CREATE OR REPLACE FUNCTION public.waitlist_unsubscribe(p_token_hash text)
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_catalog'
AS $function$
begin
  if p_token_hash is null or p_token_hash !~ '^[0-9a-f]{64}$' then
    return 'invalid';
  end if;

  delete from public.waitlist_signups
  where unsubscribe_token_hash = p_token_hash;

  if not found then
    -- Either the token is nonsense or the row is already gone. From where the
    -- person stands those are the same state -- they are not on the list --
    -- so the page says exactly that and never "your link is broken".
    return 'not_listed';
  end if;

  return 'removed';
end;
$function$;


ALTER TABLE public.waitlist_signups ENABLE ROW LEVEL SECURITY;

COMMENT ON COLUMN public.waitlist_signups.referral_source IS 'Self-reported discovery channel; NULL for legacy signups. No person names or locations.';
