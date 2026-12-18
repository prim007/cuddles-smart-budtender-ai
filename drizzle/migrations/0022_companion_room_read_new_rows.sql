ALTER POLICY companion_room_read ON public.companion_rooms
USING (
  (owner_id = (select auth.uid()) OR friend_id = (select auth.uid()))
  AND (friend_id IS NULL OR public.are_connected(owner_id, friend_id))
);