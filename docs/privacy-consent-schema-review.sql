-- REVIEW ONLY. Do not run in production until operator, region, text and legal basis are verified.
-- Version is a placeholder for a reviewed immutable document. No data migration performed.
begin;
create table if not exists public.privacy_consent_events (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  document_version text not null check (document_version = '2026-11-30-draft'),
  accepted_at timestamptz not null default now(),
  primary key(user_id,document_version)
);
alter table public.privacy_consent_events enable row level security;
revoke all on public.privacy_consent_events from public, anon, authenticated;
grant select on public.privacy_consent_events to authenticated;
grant insert(document_version) on public.privacy_consent_events to authenticated;
create policy consent_own_read on public.privacy_consent_events for select to authenticated using ((select auth.uid())=user_id);
create policy consent_own_insert on public.privacy_consent_events for insert to authenticated with check ((select auth.uid())=user_id);
commit;
-- Separate withdrawal/rights workflow and server-side enforcement across RPCs and RLS still required.
-- On staging: test no anonymous access, no cross-user reads/inserts, no timestamp override,
-- no update/delete, duplicate handling, new document version, and deletion/retention policy.
