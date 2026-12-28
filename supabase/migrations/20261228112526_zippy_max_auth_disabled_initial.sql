-- Additive, service-only MAX authorization storage. No existing records modified.
begin;
create table public.zippy_max_settings (
 id smallint primary key check (id=1),
 enabled boolean not null default false,
 phone_hash_key text not null default (gen_random_uuid()::text || gen_random_uuid()::text)
);
insert into public.zippy_max_settings(id,enabled) values (1,false);
alter table public.zippy_max_settings enable row level security;
revoke all on public.zippy_max_settings from public, anon, authenticated;
grant select,update on public.zippy_max_settings to service_role;
create table public.zippy_max_accounts (
 max_user_id text primary key check (max_user_id ~ '^[1-9][0-9]{0,19}$'),
 account_id uuid unique references auth.users(id) on delete cascade,
 email_alias text not null unique,
 phone_hash text not null unique check (phone_hash ~ '^[0-9a-f]{64}$'),
 consent_at timestamptz not null,
 created_at timestamptz not null default now()
);
alter table public.zippy_max_accounts enable row level security;
revoke all on public.zippy_max_accounts from public, anon, authenticated;
grant select,insert,update on public.zippy_max_accounts to service_role;
create table public.zippy_max_proofs (
 proof_hash text primary key check (proof_hash ~ '^[0-9a-f]{64}$'),
 max_user_id text not null check (max_user_id ~ '^[1-9][0-9]{0,19}$'),
 created_at timestamptz not null default now(),
 expires_at timestamptz not null
);
create index zippy_max_proofs_exp_idx on public.zippy_max_proofs(expires_at);
create index zippy_max_proofs_user_idx on public.zippy_max_proofs(max_user_id,created_at);
alter table public.zippy_max_proofs enable row level security;
revoke all on public.zippy_max_proofs from public, anon, authenticated;
grant select,insert,delete on public.zippy_max_proofs to service_role;
-- Atomic replay protection & per-identity rate limit. Invoker rights only.
create function public.zippy_max_claim_proof(p_hash text,p_max_id text)
returns boolean language plpgsql security invoker set search_path='' as $$
begin
 if p_hash !~ '^[0-9a-f]{64}$' or p_max_id !~ '^[1-9][0-9]{0,19}$' then return false; end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('zippy-max:'||p_max_id,0));
 delete from public.zippy_max_proofs where proof_hash in (
  select proof_hash from public.zippy_max_proofs where expires_at < pg_catalog.now() limit 100
 );
 if (select count(*) from public.zippy_max_proofs where max_user_id=p_max_id and created_at > pg_catalog.now()-interval '5 minutes') >= 8 then return false; end if;
 insert into public.zippy_max_proofs(proof_hash,max_user_id,expires_at)
 values(p_hash,p_max_id,pg_catalog.now()+interval '6 minutes') on conflict do nothing;
 return found;
end;
$$;
revoke all on function public.zippy_max_claim_proof(text,text) from public,anon,authenticated;
grant execute on function public.zippy_max_claim_proof(text,text) to service_role;
commit;
