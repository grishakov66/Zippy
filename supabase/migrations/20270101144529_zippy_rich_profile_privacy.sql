-- Profile details are private by default. Only explicitly shared channel metadata
-- and profile photos may be viewed by other active users; birthdays and verified
-- phone numbers require a separate opt-in and mutual contacts.
create table public.zippy_profile_details (
 user_id uuid primary key default auth.uid() references public.zippy_profiles(id) on delete cascade,
 birth_day smallint,
 birth_month smallint,
 birthdays_for_contacts boolean not null default false,
 phone_for_contacts boolean not null default false,
 featured_channel_id uuid references public.zippy_rooms(id) on delete set null,
 avatar_path text,
 check ((birth_day is null and birth_month is null) or
 (birth_day is not null and birth_month is not null and birth_month between 1 and 12
 and birth_day between 1 and case birth_month when 2 then 29 when 4 then 30 when 6 then 30 when 9 then 30 when 11 then 30 else 31 end)),
 check (avatar_path is null or (avatar_path ~ '^[0-9a-f-]{36}/[0-9a-f-]{36}\.jpg$' and split_part(avatar_path,'/',1)=user_id::text))
);
alter table public.zippy_profile_details enable row level security;
revoke all on public.zippy_profile_details from public,anon,authenticated;
grant select on public.zippy_profile_details to authenticated;
grant insert(user_id,birth_day,birth_month,birthdays_for_contacts,phone_for_contacts,featured_channel_id,avatar_path) on public.zippy_profile_details to authenticated;
grant update(birth_day,birth_month,birthdays_for_contacts,phone_for_contacts,featured_channel_id,avatar_path) on public.zippy_profile_details to authenticated;
create policy profile_details_own_read on public.zippy_profile_details for select to authenticated
 using(user_id=(select auth.uid()) and public.zippy_is_active());
create policy profile_details_own_insert on public.zippy_profile_details for insert to authenticated
 with check(user_id=(select auth.uid()) and public.zippy_is_active() and
 (featured_channel_id is null or exists(select 1 from public.zippy_rooms r where r.id=featured_channel_id and r.owner_id=auth.uid() and r.kind='channel')));
create policy profile_details_own_update on public.zippy_profile_details for update to authenticated
 using(user_id=(select auth.uid()) and public.zippy_is_active())
 with check(user_id=(select auth.uid()) and public.zippy_is_active() and
 (featured_channel_id is null or exists(select 1 from public.zippy_rooms r where r.id=featured_channel_id and r.owner_id=auth.uid() and r.kind='channel')));

create function zippy_internal.can_view_profile(target uuid)
returns boolean language sql stable security definer set search_path='' as $$
 select auth.uid() is not null and public.zippy_is_active()
 and exists(select 1 from public.zippy_roles r where r.user_id=target and not r.blocked)
 and (target=auth.uid() or not exists(select 1 from public.zippy_blocks b
 where (b.owner_id=target and b.blocked_id=auth.uid()) or (b.owner_id=auth.uid() and b.blocked_id=target)))
$$;
revoke all on function zippy_internal.can_view_profile(uuid) from public,anon;
grant execute on function zippy_internal.can_view_profile(uuid) to authenticated;

create function zippy_internal.mutual_profile_contacts(target uuid)
returns boolean language sql stable security definer set search_path='' as $$
 select exists(select 1 from public.zippy_contacts where owner_id=target and contact_id=auth.uid())
 and exists(select 1 from public.zippy_contacts where owner_id=auth.uid() and contact_id=target)
$$;
revoke all on function zippy_internal.mutual_profile_contacts(uuid) from public,anon;
-- Private helper is used only inside profile_view, not exposed as a client operation.

create function zippy_internal.profile_view(target uuid)
returns table(id uuid,display_name text,username text,bio text,avatar_url text,avatar_path text,birth_day smallint,birth_month smallint,phone text,channel jsonb)
language sql stable security definer set search_path='' as $$
 select p.id,p.display_name,p.username,p.bio,p.avatar_url,d.avatar_path,
 case when target=auth.uid() or (d.birthdays_for_contacts and zippy_internal.mutual_profile_contacts(target)) then d.birth_day end,
 case when target=auth.uid() or (d.birthdays_for_contacts and zippy_internal.mutual_profile_contacts(target)) then d.birth_month end,
 case when u.phone_confirmed_at is not null and u.phone ~ '^\+?[1-9][0-9]{7,14}$'
 and (target=auth.uid() or (d.phone_for_contacts and zippy_internal.mutual_profile_contacts(target)))
 then '+'||pg_catalog.ltrim(u.phone,'+') end,
 c.channel
 from public.zippy_profiles p
 left join public.zippy_profile_details d on d.user_id=p.id
 left join auth.users u on u.id=p.id
 left join lateral (
  select jsonb_build_object('id',r.id,'title',r.title,'kind',r.kind,'owner_id',r.owner_id,
   'subscribers',(select count(*) from public.zippy_room_members m where m.room_id=r.id and m.user_id<>r.owner_id),
   'can_open',(r.owner_id=auth.uid() or exists(select 1 from public.zippy_room_members m where m.room_id=r.id and m.user_id=auth.uid())),
   'can_join',coalesce(d.featured_channel_id=r.id,false)) as channel
  from public.zippy_rooms r
  where r.owner_id=p.id and r.kind='channel'
   and (d.featured_channel_id=r.id or r.owner_id=auth.uid() or exists(select 1 from public.zippy_room_members m where m.room_id=r.id and m.user_id=auth.uid()))
  order by (r.id=d.featured_channel_id) desc nulls last,r.created_at desc nulls last,r.id
  limit 1
 ) c on true
 where p.id=target and zippy_internal.can_view_profile(target)
$$;
revoke all on function zippy_internal.profile_view(uuid) from public,anon;
grant execute on function zippy_internal.profile_view(uuid) to authenticated;
create function public.zippy_profile_view(target uuid)
returns table(id uuid,display_name text,username text,bio text,avatar_url text,avatar_path text,birth_day smallint,birth_month smallint,phone text,channel jsonb)
language sql stable security invoker set search_path='' as $$ select * from zippy_internal.profile_view(target) $$;
revoke all on function public.zippy_profile_view(uuid) from public,anon;
grant execute on function public.zippy_profile_view(uuid) to authenticated;

-- Join is available only after the owner explicitly features the channel.
create function zippy_internal.join_profile_channel(channel_id uuid)
returns boolean language plpgsql security definer set search_path='' as $$
declare owner uuid;
begin
 select r.owner_id into owner from public.zippy_rooms r
 join public.zippy_profile_details d on d.user_id=r.owner_id and d.featured_channel_id=r.id
 where r.id=channel_id and r.kind='channel' for share of d,r;
 if owner is null or not zippy_internal.can_view_profile(owner) then return false; end if;
 if owner<>auth.uid() then
  insert into public.zippy_room_members(room_id,user_id) values(channel_id,auth.uid()) on conflict do nothing;
 end if;
 return true;
end $$;
revoke all on function zippy_internal.join_profile_channel(uuid) from public,anon;
grant execute on function zippy_internal.join_profile_channel(uuid) to authenticated;
create function public.zippy_join_profile_channel(channel_id uuid)
returns boolean language sql security invoker set search_path='' as $$select zippy_internal.join_profile_channel(channel_id)$$;
revoke all on function public.zippy_join_profile_channel(uuid) from public,anon;
grant execute on function public.zippy_join_profile_channel(uuid) to authenticated;

-- Private, bounded profile images. The pointer is stored separately from the
-- publicly readable profile table. Old photos cease to be linkable on replacement.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
 values('zippy-profile-photos','zippy-profile-photos',false,2097152,array['image/jpeg']);
create function zippy_internal.profile_photo_read(path text)
returns boolean language sql stable security definer set search_path='' as $$
 select public.zippy_is_active() and (split_part(path,'/',1)=auth.uid()::text
 or exists(select 1 from public.zippy_profile_details d where d.avatar_path=path and zippy_internal.can_view_profile(d.user_id)))
$$;
revoke all on function zippy_internal.profile_photo_read(text) from public,anon;
grant execute on function zippy_internal.profile_photo_read(text) to authenticated;
create policy zippy_profile_photo_read on storage.objects for select to authenticated using(bucket_id='zippy-profile-photos' and zippy_internal.profile_photo_read(name));
create policy zippy_profile_photo_upload on storage.objects for insert to authenticated
 with check(bucket_id='zippy-profile-photos' and public.zippy_is_active() and split_part(name,'/',1)=auth.uid()::text and name ~ '^[0-9a-f-]{36}/[0-9a-f-]{36}\.jpg$');
create policy zippy_profile_photo_delete on storage.objects for delete to authenticated
 using(bucket_id='zippy-profile-photos' and public.zippy_is_active() and split_part(name,'/',1)=auth.uid()::text
 and not exists(select 1 from public.zippy_profile_details d where d.user_id=auth.uid() and d.avatar_path=name));
create index if not exists zippy_profile_details_avatar_idx on public.zippy_profile_details(avatar_path) where avatar_path is not null;
create index if not exists zippy_profile_channel_owner_idx on public.zippy_rooms(owner_id,kind,created_at desc);
