-- External identity names are profile display text only. Never grant roles
-- or match existing accounts by these untrusted metadata values.
CREATE OR REPLACE FUNCTION public.zippy_new_user()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO ''
AS $function$
DECLARE
 display text := COALESCE(
   NULLIF(pg_catalog.btrim(pg_catalog.left(NEW.raw_user_meta_data->>'display_name',80)),''),
   NULLIF(pg_catalog.btrim(pg_catalog.left(NEW.raw_user_meta_data->>'full_name',80)),''),
   NULLIF(pg_catalog.btrim(pg_catalog.left(NEW.raw_user_meta_data->>'name',80)),''),
   NULLIF(pg_catalog.btrim(pg_catalog.left(NEW.raw_user_meta_data->>'first_name',80)),''),
   'Пользователь');
 candidate text;
BEGIN
 IF NOT EXISTS (SELECT 1 FROM public.zippy_profiles WHERE id=NEW.id) THEN
  LOOP
   candidate := zippy_internal.next_numbered_username(display);
   INSERT INTO public.zippy_profiles(id,display_name,username) VALUES(NEW.id,display,candidate) ON CONFLICT DO NOTHING;
   IF FOUND OR EXISTS(SELECT 1 FROM public.zippy_profiles WHERE id=NEW.id) THEN EXIT; END IF;
  END LOOP;
 END IF;
 INSERT INTO public.zippy_roles(user_id,role) VALUES(NEW.id,'user') ON CONFLICT(user_id) DO NOTHING;
 RETURN NEW;
END;
$function$;
REVOKE ALL ON FUNCTION public.zippy_new_user() FROM PUBLIC, anon, authenticated;

-- Check provider name, old registration, uniqueness and unprivileged user role.
-- Synthetic test accounts and counters are rolled back before commit.
DO $$
DECLARE
 a uuid := gen_random_uuid();
 b uuid := gen_random_uuid();
 n text := pg_catalog.left('oauth' || pg_catalog.translate(pg_catalog.replace(a::text,'-',''),'0123456789','abcdefghij'),27);
BEGIN
 BEGIN
  INSERT INTO auth.users(id,raw_user_meta_data) VALUES
  (a,pg_catalog.jsonb_build_object('full_name',n,'role','owner')),
  (b,pg_catalog.jsonb_build_object('display_name',n));
  IF (SELECT username FROM public.zippy_profiles WHERE id=a) IS DISTINCT FROM n||'00001'
    OR (SELECT username FROM public.zippy_profiles WHERE id=b) IS DISTINCT FROM n||'00002'
    OR (SELECT display_name FROM public.zippy_profiles WHERE id=a) IS DISTINCT FROM n
    OR (SELECT count(*) FROM public.zippy_roles WHERE user_id IN (a,b) AND role='user') <> 2
  THEN RAISE EXCEPTION 'Profile provisioning test failed'; END IF;
  RAISE EXCEPTION USING ERRCODE='ZP001', MESSAGE='Rollback synthetic test accounts';
 EXCEPTION WHEN SQLSTATE 'ZP001' THEN NULL;
 END;
END $$;
