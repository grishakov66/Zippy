-- First-party, non-redeemable Zippy gift catalog. No card charging, cash-out,
-- random rewards, user-to-user trading, or client-side balance mutation.
create table public.zippy_store_catalog(
 sku text primary key check(sku ~ '^[a-z][a-z0-9_-]{1,40}$'),
 stars_price integer not null check(stars_price between 0 and 100000),
 sort_order integer not null,
 active boolean not null default true
);
insert into public.zippy_store_catalog(sku,stars_price,sort_order) values
 ('spark',0,10),('thanks',0,20),('crystal',25,30),('comet',50,40),('aurora',100,50),('orbit',150,60);

create table public.zippy_store_wallets(
 user_id uuid primary key references public.zippy_profiles(id) on delete cascade,
 balance bigint not null default 0 check(balance between 0 and 1000000000),
 updated_at timestamptz not null default now()
);
create table public.zippy_store_gifts(
 id uuid primary key default gen_random_uuid(),
 request_id uuid not null,
 sender_id uuid references public.zippy_profiles(id) on delete set null,
 recipient_id uuid not null references public.zippy_profiles(id) on delete cascade,
 sku text not null references public.zippy_store_catalog(sku),
 stars_paid integer not null check(stars_paid>=0),
 note text not null default '' check(char_length(note)<=160),
 created_at timestamptz not null default now(),
 unique(sender_id,request_id)
);
create index zippy_gifts_recipient_created on public.zippy_store_gifts(recipient_id,created_at desc);
create index zippy_gifts_sender_created on public.zippy_store_gifts(sender_id,created_at desc);
create table public.zippy_store_ledger(
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references public.zippy_profiles(id) on delete cascade,
 gift_id uuid references public.zippy_store_gifts(id) on delete set null,
 amount integer not null check(amount<>0),
 reason text not null check(reason in ('gift','credit')),
 created_at timestamptz not null default now()
);
create index zippy_store_ledger_user_created on public.zippy_store_ledger(user_id,created_at desc);

alter table public.zippy_store_catalog enable row level security;
alter table public.zippy_store_wallets enable row level security;
alter table public.zippy_store_gifts enable row level security;
alter table public.zippy_store_ledger enable row level security;
revoke all on public.zippy_store_catalog,public.zippy_store_wallets,public.zippy_store_gifts,public.zippy_store_ledger from public,anon,authenticated;
grant select on public.zippy_store_catalog,public.zippy_store_wallets,public.zippy_store_gifts,public.zippy_store_ledger to authenticated;
create policy zippy_catalog_read on public.zippy_store_catalog for select to authenticated
 using (public.zippy_is_active());
create policy zippy_wallet_own_read on public.zippy_store_wallets for select to authenticated
 using (user_id=(select auth.uid()) and public.zippy_is_active());
create policy zippy_gift_own_read on public.zippy_store_gifts for select to authenticated
 using (((select auth.uid())=sender_id or (select auth.uid())=recipient_id) and public.zippy_is_active());
create policy zippy_ledger_own_read on public.zippy_store_ledger for select to authenticated
 using (user_id=(select auth.uid()) and public.zippy_is_active());

-- Serialized per sender, atomic debit and gift creation. Client provides SKU
-- and recipient only, never the price, balance, sender identity, or timestamp.
create function zippy_internal.send_store_gift(p_sku text,p_recipient uuid,p_note text,p_request uuid)
returns uuid language plpgsql security definer set search_path='' as $$
declare
 u uuid:=auth.uid(); item_price integer; existing public.zippy_store_gifts%rowtype; gid uuid; remain bigint;
 note_value text:=btrim(coalesce(p_note,''));
begin
 if u is null or not public.zippy_is_active() or p_recipient is null or p_request is null or p_sku is null or char_length(note_value)>160 then
  raise exception 'gift_not_allowed' using errcode='P0001';
 end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(u::text,7741));
 select * into existing from public.zippy_store_gifts where sender_id=u and request_id=p_request;
 if found then
  if existing.recipient_id=p_recipient and existing.sku=p_sku and existing.note=note_value then return existing.id; end if;
  raise exception 'request_conflict' using errcode='P0001';
 end if;
 if p_recipient<>u and (
   not coalesce(public.zippy_can_message(p_recipient),false)
   or not exists(select 1 from public.zippy_contacts where owner_id=u and contact_id=p_recipient)
   or not exists(select 1 from public.zippy_contacts where owner_id=p_recipient and contact_id=u)
 ) then raise exception 'recipient_unavailable' using errcode='P0001'; end if;
 select stars_price into item_price from public.zippy_store_catalog where sku=p_sku and active;
 if not found then raise exception 'gift_unavailable' using errcode='P0001';end if;
 if (select count(*) from public.zippy_store_gifts where sender_id=u and created_at >= now()-interval '24 hours')>=20
  or (item_price=0 and (select count(*) from public.zippy_store_gifts where sender_id=u and stars_paid=0 and created_at>=now()-interval '24 hours')>=5)
 then raise exception 'gift_limit' using errcode='P0001';end if;
 if item_price>0 then
  update public.zippy_store_wallets set balance=balance-item_price,updated_at=now()
   where user_id=u and balance>=item_price returning balance into remain;
  if not found then raise exception 'insufficient_stars' using errcode='P0001';end if;
 end if;
 insert into public.zippy_store_gifts(request_id,sender_id,recipient_id,sku,stars_paid,note)
 values(p_request,u,p_recipient,p_sku,item_price,note_value) returning id into gid;
 if item_price>0 then
  insert into public.zippy_store_ledger(user_id,gift_id,amount,reason) values(u,gid,-item_price,'gift');
 end if;
 return gid;
end $$;
revoke all on function zippy_internal.send_store_gift(text,uuid,text,uuid) from public,anon,authenticated;
grant execute on function zippy_internal.send_store_gift(text,uuid,text,uuid) to authenticated;
create function public.zippy_send_store_gift(p_sku text,p_recipient uuid,p_note text,p_request uuid)
returns uuid language sql security invoker set search_path='' as $$
 select zippy_internal.send_store_gift(p_sku,p_recipient,p_note,p_request)
$$;
revoke all on function public.zippy_send_store_gift(text,uuid,text,uuid) from public,anon,authenticated;
grant execute on function public.zippy_send_store_gift(text,uuid,text,uuid) to authenticated;
