-- Registration is authorized by a matching, private, short-lived reservation
-- created by the MAX verification service. Existing accounts are untouched.
alter table public.zippy_max_accounts
 add column pending_user_id uuid unique;
create function zippy_internal.require_max_registration()
returns trigger language plpgsql security definer set search_path='' as $$
begin
 if new.email is null or new.email !~ '^zippy-[0-9a-f]{16}@zippy[.]invalid$'
    or coalesce(new.phone,'') <> '' or new.is_anonymous
    or coalesce(new.encrypted_password,'') = ''
    or not exists(
      select 1 from public.zippy_max_accounts a
      where a.pending_user_id=new.id and a.email_alias=new.email
        and a.account_id is null and a.created_at>pg_catalog.now()-interval '10 minutes'
    )
 then
   raise exception using errcode='42501',message='New registrations require MAX verification';
 end if;
 return new;
end;
$$;
revoke all on function zippy_internal.require_max_registration() from public, anon, authenticated;
create trigger zippy_require_max_registration before insert on auth.users
for each row execute function zippy_internal.require_max_registration();
