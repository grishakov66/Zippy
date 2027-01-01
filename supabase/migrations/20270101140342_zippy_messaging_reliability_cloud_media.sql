-- Zippy: authenticated messaging, private cloud notes/contacts, opt-in discovery,
-- media and moderation. Additive migration; existing accounts and messages retained.
grant usage on schema zippy_internal to authenticated;
revoke execute on function public.rls_auto_enable() from public, anon, authenticated;
revoke truncate, references, trigger on public.zippy_privacy, public.zippy_reactions from anon, authenticated;

create table public.zippy_contacts (
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  contact_id uuid not null references public.zippy_profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key(owner_id,contact_id), check(owner_id<>contact_id)
);
alter table public.zippy_contacts enable row level security;
revoke all on public.zippy_contacts from public,anon,authenticated;
grant select,delete on public.zippy_contacts to authenticated;
grant insert(contact_id,owner_id) on public.zippy_contacts to authenticated;
create policy contacts_read on public.zippy_contacts for select to authenticated using(owner_id=(select auth.uid()) and public.zippy_is_active());
create policy contacts_add on public.zippy_contacts for insert to authenticated with check(owner_id=(select auth.uid()) and public.zippy_is_active() and exists(select 1 from public.zippy_profiles p where p.id=contact_id));
create policy contacts_remove on public.zippy_contacts for delete to authenticated using(owner_id=(select auth.uid()) and public.zippy_is_active());

create table public.zippy_saved_entries(
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  body text not null check(char_length(btrim(body)) between 1 and 6000),
  created_at timestamptz not null default now()
);
create index zippy_saved_owner_time on public.zippy_saved_entries(owner_id,created_at,id);
alter table public.zippy_saved_entries enable row level security;
revoke all on public.zippy_saved_entries from public,anon,authenticated;
grant select,delete on public.zippy_saved_entries to authenticated;
grant insert(id,body) on public.zippy_saved_entries to authenticated;
grant update(body) on public.zippy_saved_entries to authenticated;
create policy saved_read on public.zippy_saved_entries for select to authenticated using(owner_id=(select auth.uid()) and public.zippy_is_active());
create policy saved_insert on public.zippy_saved_entries for insert to authenticated with check(owner_id=(select auth.uid()) and public.zippy_is_active());
create policy saved_update on public.zippy_saved_entries for update to authenticated using(owner_id=(select auth.uid()) and public.zippy_is_active()) with check(owner_id=(select auth.uid()) and public.zippy_is_active());
create policy saved_delete on public.zippy_saved_entries for delete to authenticated using(owner_id=(select auth.uid()) and public.zippy_is_active());

-- Deletion just for oneself never deletes the peer's history.
create table public.zippy_hidden_messages(
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  message_id uuid not null references public.zippy_messages(id) on delete cascade,
  primary key(owner_id,message_id)
);
alter table public.zippy_hidden_messages enable row level security;
revoke all on public.zippy_hidden_messages from public,anon,authenticated;
grant select,delete on public.zippy_hidden_messages to authenticated;
grant insert(message_id,owner_id) on public.zippy_hidden_messages to authenticated;
create policy hidden_read on public.zippy_hidden_messages for select to authenticated using(owner_id=(select auth.uid()) and public.zippy_is_active());
create policy hidden_insert on public.zippy_hidden_messages for insert to authenticated with check(owner_id=(select auth.uid()) and public.zippy_is_active() and exists(select 1 from public.zippy_messages m where m.id=message_id));
create policy hidden_delete on public.zippy_hidden_messages for delete to authenticated using(owner_id=(select auth.uid()) and public.zippy_is_active());

-- Privacy choices, with existing conversations retaining their existing default.
create or replace function public.zippy_can_message(peer uuid) returns boolean
language sql stable security definer set search_path='' as $$
 select auth.uid() is not null and peer<>auth.uid() and public.zippy_is_active()
 and exists(select 1 from public.zippy_roles where user_id=peer and not blocked)
 and not exists(select 1 from public.zippy_blocks where (owner_id=auth.uid() and blocked_id=peer) or (owner_id=peer and blocked_id=auth.uid()))
 and case coalesce((select settings->>'messagesFrom' from public.zippy_privacy where user_id=peer),'everyone')
 when 'nobody' then false
 when 'contacts' then exists(select 1 from public.zippy_contacts where owner_id=peer and contact_id=auth.uid())
 else true end
$$;
revoke all on function public.zippy_can_message(uuid) from public,anon;
grant execute on function public.zippy_can_message(uuid) to authenticated;

-- A phone lookup matches only explicit opt-in and verified MAX/legacy records.
-- Neither the stored phone digest nor a raw phone number is returned.
create function zippy_internal.find_discoverable_phone(p_phone text)
returns table(id uuid,display_name text,username text,avatar_url text)
language sql stable security definer set search_path='' as $$
 select p.id,p.display_name,p.username,p.avatar_url
 from public.zippy_profiles p
 left join auth.users u on u.id=p.id
 left join public.zippy_max_accounts m on m.account_id=p.id
 cross join public.zippy_max_settings s
 where auth.uid() is not null and s.id=1 and public.zippy_is_active()
 and p.id<>auth.uid() and p.discover_by_phone and public.zippy_can_message(p.id)
 and p_phone ~ '^[+][1-9][0-9]{7,14}$'
 and ((u.phone_confirmed_at is not null and '+'||pg_catalog.ltrim(u.phone,'+')=p_phone)
      or (m.account_id is not null and m.phone_hash=pg_catalog.encode(extensions.hmac(p_phone,s.phone_hash_key,'sha256'),'hex')))
 limit 1
$$;
revoke all on function zippy_internal.find_discoverable_phone(text) from public,anon;
grant execute on function zippy_internal.find_discoverable_phone(text) to authenticated;
create or replace function public.zippy_find_phone(p_phone text)
returns table(id uuid,display_name text,username text)
language sql stable security invoker set search_path='' as $$
 select f.id,f.display_name,f.username from zippy_internal.find_discoverable_phone(p_phone) f
$$;
revoke all on function public.zippy_find_phone(text) from public,anon;
grant execute on function public.zippy_find_phone(text) to authenticated;
create or replace function public.zippy_sync_contacts(p_phones text[])
returns table(id uuid,display_name text,username text,avatar_url text,matched_phone text)
language plpgsql stable security invoker set search_path='' as $$
begin
 if auth.uid() is null or coalesce(cardinality(p_phones),0)>100 then raise insufficient_privilege; end if;
 return query select distinct f.id,f.display_name,f.username,f.avatar_url,n.phone
 from unnest(p_phones) n(phone) cross join lateral zippy_internal.find_discoverable_phone(n.phone) f;
end
$$;
revoke all on function public.zippy_sync_contacts(text[]) from public,anon;
grant execute on function public.zippy_sync_contacts(text[]) to authenticated;

-- Existing rows keep dates; future inserts use server date. Media object names stay
-- private; the path must belong to the actual sender.
alter table public.zippy_messages
 add column edited_at timestamptz,
 add column media_name text check(char_length(media_name)<=200),
 add column media_type text check(char_length(media_type)<=100),
 add column media_size bigint check(media_size between 1 and 52428800),
 add constraint zippy_message_kind check(kind in ('text','forward','image','video','voice','file'));
alter table public.zippy_room_posts
 add column kind text not null default 'text' check(kind in ('text','forward','image','video','voice','file')),
 add column reply_to uuid references public.zippy_room_posts(id) on delete set null,
 add column edited_at timestamptz,
 add column media_name text check(char_length(media_name)<=200),
 add column media_type text check(char_length(media_type)<=100),
 add column media_size bigint check(media_size between 1 and 52428800);
grant insert(media_name,media_type,media_size) on public.zippy_messages to authenticated;
grant insert(id,kind,reply_to,media_name,media_type,media_size) on public.zippy_room_posts to authenticated;
grant update(body),delete on public.zippy_room_posts to authenticated;

create function zippy_internal.check_zippy_message() returns trigger language plpgsql security invoker set search_path='' as $$
begin
 if tg_op='UPDATE' then
  -- FK cleanup may null reply_to; it is not an edit.
  if new.body is distinct from old.body then
   if old.kind not in ('text','forward') then raise exception 'media cannot be edited'; end if;
   new.edited_at=now();
  end if;
  return new;
 end if;
 new.created_at=now();
 if new.kind in ('image','video','voice','file') then
  if pg_catalog.split_part(new.body,'/',1)<>new.sender_id::text
    or new.body !~ '^[0-9a-f-]{36}/[0-9a-f-]{36}/[A-Za-z0-9._-]{1,160}$'
    or new.media_name is null or new.media_type is null or new.media_size is null
    or not exists(select 1 from storage.objects o where o.bucket_id='zippy-media' and o.name=new.body)
  then raise exception 'invalid private media object'; end if;
 else
  if new.media_name is not null or new.media_type is not null or new.media_size is not null then raise exception 'unexpected media metadata'; end if;
 end if;
 if new.reply_to is not null then
  if tg_table_name='zippy_messages' then
   if not exists(select 1 from public.zippy_messages m where m.id=new.reply_to and ((m.sender_id=new.sender_id and m.recipient_id=new.recipient_id) or (m.sender_id=new.recipient_id and m.recipient_id=new.sender_id))) then raise exception 'invalid reply'; end if;
  else
   if not exists(select 1 from public.zippy_room_posts p where p.id=new.reply_to and p.room_id=new.room_id) then raise exception 'invalid reply'; end if;
  end if;
 end if;
 return new;
end
$$;
revoke all on function zippy_internal.check_zippy_message() from public,anon,authenticated;
create trigger zippy_message_check before insert or update on public.zippy_messages for each row execute function zippy_internal.check_zippy_message();
create trigger zippy_room_message_check before insert or update on public.zippy_room_posts for each row execute function zippy_internal.check_zippy_message();

create function zippy_internal.room_participant(p_room uuid) returns boolean
language sql stable security definer set search_path='' as $$
 select auth.uid() is not null and public.zippy_is_active() and exists(select 1 from public.zippy_rooms r where r.id=p_room and (r.owner_id=auth.uid() or exists(select 1 from public.zippy_room_members m where m.room_id=r.id and m.user_id=auth.uid())))
$$;
create function zippy_internal.room_owner(p_room uuid) returns boolean
language sql stable security definer set search_path='' as $$
 select auth.uid() is not null and public.zippy_is_active() and exists(select 1 from public.zippy_rooms r where r.id=p_room and r.owner_id=auth.uid())
$$;
create function zippy_internal.can_invite(p_user uuid) returns boolean
language sql stable security definer set search_path='' as $$
 select auth.uid() is not null and public.zippy_can_message(p_user)
 and case coalesce((select settings->>'groupInvites' from public.zippy_privacy where user_id=p_user),'everyone')
 when 'nobody' then false when 'contacts' then exists(select 1 from public.zippy_contacts c where c.owner_id=p_user and c.contact_id=auth.uid()) else true end
$$;
revoke all on function zippy_internal.room_participant(uuid),zippy_internal.room_owner(uuid),zippy_internal.can_invite(uuid) from public,anon;
grant execute on function zippy_internal.room_participant(uuid),zippy_internal.room_owner(uuid),zippy_internal.can_invite(uuid) to authenticated;
-- Private helper avoids mutual rooms/members policy recursion.
alter policy room_members_read on public.zippy_room_members using(zippy_internal.room_participant(room_id));
alter policy members_add on public.zippy_room_members with check(zippy_internal.room_owner(room_id) and zippy_internal.can_invite(user_id));
alter policy members_leave on public.zippy_room_members using(user_id=(select auth.uid()) or zippy_internal.room_owner(room_id));
alter policy rooms_read on public.zippy_rooms using(zippy_internal.room_participant(id));
grant update(title) on public.zippy_rooms to authenticated;
create policy room_rename on public.zippy_rooms for update to authenticated using(zippy_internal.room_owner(id)) with check(zippy_internal.room_owner(id));
create policy room_post_edit on public.zippy_room_posts for update to authenticated using(sender_id=(select auth.uid()) and zippy_internal.room_participant(room_id)) with check(sender_id=(select auth.uid()) and zippy_internal.room_participant(room_id));
create policy room_post_delete on public.zippy_room_posts for delete to authenticated using((sender_id=(select auth.uid()) and zippy_internal.room_participant(room_id)) or zippy_internal.room_owner(room_id));

create table public.zippy_room_reactions(
  message_id uuid not null references public.zippy_room_posts(id) on delete cascade,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  emoji text not null check(emoji in ('👍','❤️','😂','🔥','😮','😢')),
  primary key(message_id,user_id)
);
alter table public.zippy_room_reactions enable row level security;
revoke all on public.zippy_room_reactions from public,anon,authenticated;
grant select,delete on public.zippy_room_reactions to authenticated;
grant insert(message_id,user_id,emoji),update(emoji) on public.zippy_room_reactions to authenticated;
create policy room_reactions_read on public.zippy_room_reactions for select to authenticated using(exists(select 1 from public.zippy_room_posts p where p.id=message_id));
create policy room_reactions_insert on public.zippy_room_reactions for insert to authenticated with check(user_id=(select auth.uid()) and exists(select 1 from public.zippy_room_posts p where p.id=message_id));
create policy room_reactions_update on public.zippy_room_reactions for update to authenticated using(user_id=(select auth.uid()) and exists(select 1 from public.zippy_room_posts p where p.id=message_id)) with check(user_id=(select auth.uid()) and exists(select 1 from public.zippy_room_posts p where p.id=message_id));
create policy room_reactions_delete on public.zippy_room_reactions for delete to authenticated using(user_id=(select auth.uid()) and exists(select 1 from public.zippy_room_posts p where p.id=message_id));
-- Private files may be retrieved only by their uploader or a conversation participant.
alter policy zippy_media_read on storage.objects using(
 bucket_id='zippy-media' and public.zippy_is_active() and (
  (storage.foldername(name))[1]=(auth.uid())::text
  or exists(select 1 from public.zippy_messages m where m.body=objects.name and m.recipient_id=auth.uid() and m.sender_id::text=(storage.foldername(objects.name))[1] and m.kind in ('image','video','voice','file'))
  or exists(select 1 from public.zippy_room_posts p where p.body=objects.name and p.sender_id::text=(storage.foldername(objects.name))[1] and p.kind in ('image','video','voice','file'))
 ));
-- Global reference check is limited to objects owned by the current user.
create function zippy_internal.media_unattached(p_path text) returns boolean
language sql stable security definer set search_path='' as $$
 select auth.uid() is not null and public.zippy_is_active() and pg_catalog.split_part(p_path,'/',1)=auth.uid()::text
 and not exists(select 1 from public.zippy_messages m where m.body=p_path and m.kind in ('image','video','voice','file'))
 and not exists(select 1 from public.zippy_room_posts p where p.body=p_path and p.kind in ('image','video','voice','file'))
$$;
revoke all on function zippy_internal.media_unattached(text) from public,anon;
grant execute on function zippy_internal.media_unattached(text) to authenticated;
create policy zippy_media_delete_unattached on storage.objects for delete to authenticated using(
 bucket_id='zippy-media' and zippy_internal.media_unattached(name)
);

create table public.zippy_message_reports(
 id uuid primary key default gen_random_uuid(),
 reporter_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 message_id uuid references public.zippy_messages(id) on delete set null,
 room_post_id uuid references public.zippy_room_posts(id) on delete set null,
 reason text not null check(reason in ('spam','harassment','unsafe','other')),
 created_at timestamptz not null default now(),
 resolved boolean not null default false
);
alter table public.zippy_message_reports enable row level security;
revoke all on public.zippy_message_reports from public,anon,authenticated;
grant select on public.zippy_message_reports to authenticated;
grant insert(message_id,room_post_id,reason) on public.zippy_message_reports to authenticated;
grant update(resolved) on public.zippy_message_reports to authenticated;
create unique index zippy_one_dm_report_per_user on public.zippy_message_reports(reporter_id,message_id) where message_id is not null;
create unique index zippy_one_room_report_per_user on public.zippy_message_reports(reporter_id,room_post_id) where room_post_id is not null;
create policy reports_read on public.zippy_message_reports for select to authenticated using(reporter_id=(select auth.uid()) or public.zippy_is_owner());
create policy reports_create on public.zippy_message_reports for insert to authenticated with check(reporter_id=(select auth.uid()) and public.zippy_is_active() and (
 (room_post_id is null and exists(select 1 from public.zippy_messages m where m.id=message_id and m.recipient_id=auth.uid() and m.sender_id<>auth.uid()))
 or (message_id is null and exists(select 1 from public.zippy_room_posts p where p.id=room_post_id and p.sender_id<>auth.uid()))
 ));
create policy reports_resolve on public.zippy_message_reports for update to authenticated using(public.zippy_is_owner()) with check(public.zippy_is_owner());

-- Latest messages and unread counters for all conversations, not just latest 500 rows.
create function public.zippy_inbox_summary()
returns table(peer_id uuid,last_id uuid,body text,kind text,created_at timestamptz,unread bigint)
language sql stable security invoker set search_path='' as $$
 with visible as materialized (
  select m.id,m.sender_id,m.recipient_id,m.body,m.kind,m.created_at,
   case when m.sender_id=auth.uid() then m.recipient_id else m.sender_id end as peer
  from public.zippy_messages m
  where (m.sender_id=auth.uid() or m.recipient_id=auth.uid())
   and not exists(select 1 from public.zippy_hidden_messages h where h.owner_id=auth.uid() and h.message_id=m.id)
 ), latest as (
  select distinct on(peer) v.peer,v.id,v.body,v.kind,v.created_at from visible v order by peer,v.created_at desc,v.id desc
 ), unread_by as (
  select v.peer,count(*) as n from visible v where v.recipient_id=auth.uid() and not exists(select 1 from public.zippy_receipts r where r.message_id=v.id) group by v.peer
 )
 select l.peer,l.id,l.body,l.kind,l.created_at,coalesce(u.n,0) from latest l left join unread_by u on u.peer=l.peer order by l.created_at desc limit 1000
$$;
revoke all on function public.zippy_inbox_summary() from public,anon;
grant execute on function public.zippy_inbox_summary() to authenticated;

create index if not exists zippy_messages_pair_time on public.zippy_messages(sender_id,recipient_id,created_at desc,id desc);
create index if not exists zippy_room_posts_time on public.zippy_room_posts(room_id,created_at desc,id desc);
create index if not exists zippy_members_user on public.zippy_room_members(user_id,room_id);
-- Existing publication already includes zippy_messages; subscribe to other changes
-- with authenticated RLS and use periodic refresh for deletes/reconnects.
do $$
declare t text;
begin
 foreach t in array array['zippy_room_posts','zippy_rooms','zippy_room_members','zippy_receipts','zippy_reactions','zippy_room_reactions','zippy_typing','zippy_saved_entries','zippy_contacts'] loop
  if not exists(select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename=t) then execute format('alter publication supabase_realtime add table public.%I',t); end if;
 end loop;
end $$;
