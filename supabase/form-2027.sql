-- FORM 2027 deployment SQL. Apply once before merging the frontend.
-- Existing grants and selected themes are preserved.
begin;
alter table public.cosmetic_grants drop constraint if exists cosmetic_grants_item_check;
alter table public.cosmetic_grants add constraint cosmetic_grants_item_check
 check (item in ('aurora','crown','void','winter2027'));
create or replace function public._theme(p jsonb) returns jsonb
language sql immutable set search_path = public as $$
 select jsonb_build_object(
 'color',case when p->>'color' ~ '^#[0-9a-fA-F]{6}$' then lower(p->>'color') else '#2f5bea' end,
 'color2',case when p->>'color2' ~ '^#[0-9a-fA-F]{6}$' then lower(p->>'color2') else null end,
 'banner',case when p->>'banner' in ('color','image') then p->>'banner' else 'color' end,
 'deco',case when p->>'deco' in ('none','dots','grid','lines','orbit','ascii','binary') then p->>'deco' else 'dots' end,
 'bg',case when p->>'bg' in ('none','tint','image') then p->>'bg' else 'none' end,
 'frame',case when p->>'frame' in ('none','ring','dots','double','square','orbit','halo','aurora','crown','void','winter2027') then p->>'frame' else 'none' end
 )
$$;
create or replace function public._exclusive() returns text[]
language sql immutable set search_path = public as $$
 select array['aurora','crown','void','winter2027']::text[]
$$;
create or replace function public.form_2027_gift_status() returns boolean
language plpgsql stable security definer set search_path = '' as $$
declare me uuid := auth.uid();
begin
 if me is null then raise exception 'auth_required'; end if;
 return exists(select 1 from public.cosmetic_grants where user_id=me and item='winter2027');
end $$;
create or replace function public.claim_form_2027_gift() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid();
begin
 if me is null then raise exception 'auth_required'; end if;
 perform public.get_my_profile();
 insert into public.cosmetic_grants(user_id,item,granted_by)
 values(me,'winter2027',null) on conflict(user_id,item) do nothing;
 return public.get_my_profile();
end $$;
revoke all on function public.form_2027_gift_status() from public,anon;
revoke all on function public.claim_form_2027_gift() from public,anon;
grant execute on function public.form_2027_gift_status() to authenticated;
grant execute on function public.claim_form_2027_gift() to authenticated;
commit;
