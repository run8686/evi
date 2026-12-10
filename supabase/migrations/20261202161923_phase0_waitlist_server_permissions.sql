-- (a) Additive only. Existing public callers keep their rights until (b).
-- NOLOGIN: Run provisions the password after this migration, never in Git.
DO $roles$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_catalog.pg_roles WHERE rolname='waitlist_server') THEN
    RAISE EXCEPTION 'waitlist_server already exists: inspect ownership/privileges before proceeding';
  END IF;
  CREATE ROLE waitlist_server NOLOGIN NOINHERIT NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS;
END;
$roles$;
GRANT USAGE ON SCHEMA public TO waitlist_server;
GRANT EXECUTE ON FUNCTION public.waitlist_confirm_with_receipt_v2(p_token_hash text) TO waitlist_server;
GRANT EXECUTE ON FUNCTION public.waitlist_mark_confirmation_delivery(p_token_hash text, p_reminder_email_id text, p_reminder_scheduled_at timestamp with time zone) TO waitlist_server;
GRANT EXECUTE ON FUNCTION public.waitlist_mark_receipt_delivered(p_token_hash text) TO waitlist_server;
GRANT EXECUTE ON FUNCTION public.waitlist_mark_reminder_cancelled(p_token_hash text, p_reminder_email_id text) TO waitlist_server;
GRANT EXECUTE ON FUNCTION public.waitlist_request_confirmation_with_referral(p_email text, p_first_name text, p_locale text, p_utm_source text, p_utm_medium text, p_utm_campaign text, p_utm_content text, p_utm_term text, p_referrer text, p_marketing_consent boolean, p_confirmation_token_hash text, p_unsubscribe_token_hash text, p_referral_source text) TO waitlist_server;
GRANT EXECUTE ON FUNCTION public.waitlist_unsubscribe(p_token_hash text) TO waitlist_server;
-- No direct table grants. Do not grant membership to authenticator or other roles.
