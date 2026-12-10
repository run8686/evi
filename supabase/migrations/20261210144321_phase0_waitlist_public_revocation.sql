-- (b) Cutover only after v3 is healthy on waitlist_server. Rollback is outside migrations/.
REVOKE EXECUTE ON FUNCTION public.waitlist_confirm(p_token_hash text) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.waitlist_confirm_with_receipt(p_token_hash text) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.waitlist_confirm_with_receipt_v2(p_token_hash text) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.waitlist_delete_stale_unconfirmed() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.waitlist_mark_confirmation_delivered(p_token_hash text) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.waitlist_mark_confirmation_delivery(p_token_hash text, p_reminder_email_id text, p_reminder_scheduled_at timestamp with time zone) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.waitlist_mark_receipt_delivered(p_token_hash text) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.waitlist_mark_reminder_cancelled(p_token_hash text, p_reminder_email_id text) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.waitlist_request_confirmation(p_email text, p_first_name text, p_locale text, p_utm_source text, p_utm_medium text, p_utm_campaign text, p_utm_content text, p_utm_term text, p_referrer text, p_marketing_consent boolean, p_confirmation_token_hash text, p_unsubscribe_token_hash text) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.waitlist_request_confirmation_with_referral(p_email text, p_first_name text, p_locale text, p_utm_source text, p_utm_medium text, p_utm_campaign text, p_utm_content text, p_utm_term text, p_referrer text, p_marketing_consent boolean, p_confirmation_token_hash text, p_unsubscribe_token_hash text, p_referral_source text) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.waitlist_request_confirmation_with_reminder(p_email text, p_first_name text, p_locale text, p_utm_source text, p_utm_medium text, p_utm_campaign text, p_utm_content text, p_utm_term text, p_referrer text, p_marketing_consent boolean, p_confirmation_token_hash text, p_unsubscribe_token_hash text) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.waitlist_stamp_invited_at() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.waitlist_unsubscribe(p_token_hash text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON TABLE public.waitlist_signups FROM anon, authenticated;
