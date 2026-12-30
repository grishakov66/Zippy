-- Compare only keyed digests, callable exclusively by the registration server.
create function zippy_internal.max_phone_hash_exists(p_hash text)
returns boolean language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is not null then raise insufficient_privilege; end if;
  if p_hash is null or p_hash !~ '^[0-9a-f]{64}$' then return false; end if;
  return exists (select 1 from public.zippy_max_accounts a where a.phone_hash = p_hash)
    or exists (
      select 1 from auth.users u cross join public.zippy_max_settings s
      where s.id=1 and u.phone ~ '^[+]?[1-9][0-9]{7,14}$'
      and pg_catalog.encode(extensions.hmac('+' || pg_catalog.ltrim(u.phone,'+'),s.phone_hash_key,'sha256'),'hex') = p_hash
    );
end;
$$;
revoke all on function zippy_internal.max_phone_hash_exists(text) from public, anon, authenticated;
grant usage on schema zippy_internal to service_role;
grant execute on function zippy_internal.max_phone_hash_exists(text) to service_role;
create function public.zippy_max_phone_exists(p_hash text)
returns boolean language sql security invoker set search_path = '' as $$
  select zippy_internal.max_phone_hash_exists(p_hash);
$$;
revoke all on function public.zippy_max_phone_exists(text) from public, anon, authenticated;
grant execute on function public.zippy_max_phone_exists(text) to service_role;
-- The existing unique digest constraint handles concurrent MAX reservations.
-- This additional guard rejects existing legacy Auth phone numbers at insertion.
create function zippy_internal.reject_registered_max_phone()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if zippy_internal.max_phone_hash_exists(new.phone_hash) then
    raise exception using errcode='23505', message='zippy_phone_already_registered';
  end if;
  return new;
end;
$$;
revoke all on function zippy_internal.reject_registered_max_phone() from public, anon, authenticated;
create trigger zippy_max_no_duplicate_phone before insert on public.zippy_max_accounts
for each row execute function zippy_internal.reject_registered_max_phone();
