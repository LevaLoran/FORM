-- Restrict name resolution in the 12 audited helper functions.
-- Rollback: ALTER FUNCTION <signature> RESET search_path;
alter function public._st_me() set search_path = pg_catalog, public, pg_temp;
alter function public._medals() set search_path = pg_catalog, public, pg_temp;
alter function public._img_ok(text, integer) set search_path = pg_catalog, public, pg_temp;
alter function public._exclusive() set search_path = pg_catalog, public, pg_temp;
alter function public._st_share_xp(integer, integer) set search_path = pg_catalog, public, pg_temp;
alter function public.profiles_guard() set search_path = pg_catalog, public, pg_temp;
alter function public._card(public.profiles) set search_path = pg_catalog, public, pg_temp;
alter function public._int(text, integer, integer) set search_path = pg_catalog, public, pg_temp;
alter function public._links(jsonb) set search_path = pg_catalog, public, pg_temp;
alter function public._own(public.profiles) set search_path = pg_catalog, public, pg_temp;
alter function public._priv(jsonb) set search_path = pg_catalog, public, pg_temp;
alter function public._reserved(text) set search_path = pg_catalog, public, pg_temp;
