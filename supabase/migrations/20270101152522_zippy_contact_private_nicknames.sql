alter table public.zippy_contacts add column nickname text;
alter table public.zippy_contacts add constraint zippy_contact_nickname_valid check (nickname is null or (nickname = btrim(nickname) and char_length(nickname) between 1 and 60));
grant select(nickname), update(nickname) on public.zippy_contacts to authenticated;
create policy contacts_rename on public.zippy_contacts for update to authenticated
 using (owner_id = (select auth.uid()) and public.zippy_is_active())
 with check (owner_id = (select auth.uid()) and public.zippy_is_active());
