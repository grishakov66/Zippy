-- A newly inserted room must be RETURNING-visible in the same statement.
alter policy rooms_read on public.zippy_rooms using(public.zippy_is_active() and (owner_id=(select auth.uid()) or zippy_internal.room_participant(id)));
