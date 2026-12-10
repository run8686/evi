-- Self-reported acquisition channel. Existing signups stay NULL.
-- Preserve all existing confirmation/reminder semantics and old browser clients.
begin;

alter table public.waitlist_signups
  add column referral_source text;

alter table public.waitlist_signups
  add constraint waitlist_signups_referral_source_allowed check (
    referral_source is null or referral_source in (
      'instagram', 'tiktok', 'social_other', 'search', 'friends_family',
      'university', 'event', 'other', 'prefer_not_to_say'
    )
  );

comment on column public.waitlist_signups.referral_source is
  'Self-reported discovery channel; NULL for legacy signups. No person names or locations.';

create function public.waitlist_request_confirmation_with_referral(
  p_email text,
  p_first_name text,
  p_locale text,
  p_utm_source text,
  p_utm_medium text,
  p_utm_campaign text,
  p_utm_content text,
  p_utm_term text,
  p_referrer text,
  p_marketing_consent boolean,
  p_confirmation_token_hash text,
  p_unsubscribe_token_hash text,
  p_referral_source text
)
returns table (result text, previous_reminder_email_id text)
language plpgsql
security definer
set search_path = ''
as $$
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
$$;

revoke all on function public.waitlist_request_confirmation_with_referral(
  text, text, text, text, text, text, text, text, text, boolean, text, text, text
) from public, anon, authenticated;
grant execute on function public.waitlist_request_confirmation_with_referral(
  text, text, text, text, text, text, text, text, text, boolean, text, text, text
) to anon;

notify pgrst, 'reload schema';
commit;
