-- Assign a permanent unique five-digit username when an Auth user is created.
-- Existing custom usernames are retained. Existing empty usernames are filled.
CREATE UNIQUE INDEX zippy_profiles_username_ci_key ON public.zippy_profiles (pg_catalog.lower(username));

CREATE TABLE zippy_internal.username_counters (
  base text PRIMARY KEY CHECK (base ~ '^[a-z]{3,27}$'),
  last_number integer NOT NULL CHECK (last_number BETWEEN 1 AND 99999)
);
ALTER TABLE zippy_internal.username_counters ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON zippy_internal.username_counters FROM PUBLIC, anon, authenticated;

CREATE FUNCTION zippy_internal.username_base(input_name text)
RETURNS text
LANGUAGE plpgsql IMMUTABLE STRICT SET search_path = ''
AS $$
DECLARE
  source text := pg_catalog.lower(input_name);
  output text := '';
  ch text;
  mapping constant jsonb := '{
    "а":"a","б":"b","в":"v","г":"g","д":"d","е":"e","ё":"yo","ж":"zh","з":"z","и":"i","й":"y","к":"k","л":"l","м":"m","н":"n","о":"o","п":"p","р":"r","с":"s","т":"t","у":"u","ф":"f","х":"kh","ц":"ts","ч":"ch","ш":"sh","щ":"shch","ъ":"","ы":"y","ь":"","э":"e","ю":"yu","я":"ya",
    "і":"i","ї":"yi","є":"ye","ґ":"g","ў":"u","ә":"a","ғ":"gh","қ":"q","ң":"ng","ө":"o","ұ":"u","ү":"u","һ":"h","ј":"j","љ":"lj","њ":"nj","ђ":"dj","ћ":"ch","џ":"dzh","ѕ":"dz","ѓ":"gj","ќ":"kj","ѝ":"i",
    "α":"a","β":"v","γ":"g","δ":"d","ε":"e","ζ":"z","η":"i","θ":"th","ι":"i","κ":"k","λ":"l","μ":"m","ν":"n","ξ":"x","ο":"o","π":"p","ρ":"r","σ":"s","ς":"s","τ":"t","υ":"y","φ":"f","χ":"ch","ψ":"ps","ω":"o",
    "ά":"a","έ":"e","ή":"i","ί":"i","ό":"o","ύ":"y","ώ":"o","ϊ":"i","ϋ":"y","ΐ":"i","ΰ":"y","ß":"ss","æ":"ae","œ":"oe","ø":"o","ł":"l","đ":"d","ð":"d","þ":"th","ı":"i"
  }'::jsonb;
BEGIN
  -- Common Russian name endings: Григорий -> grigory, Дмитрий -> dmitry.
  source := pg_catalog.replace(pg_catalog.replace(source, 'ий', 'й'), 'ый', 'й');
  FOR i IN 1..pg_catalog.char_length(source) LOOP
    ch := pg_catalog.substr(source, i, 1);
    output := output || COALESCE(mapping->>ch, ch);
  END LOOP;
  -- Remove diacritics on Latin names (e.g. José -> jose) and punctuation.
  output := pg_catalog.regexp_replace(normalize(output, NFD), '[^a-z]', '', 'g');
  output := pg_catalog.left(output, 27);
  IF pg_catalog.char_length(output) < 3 THEN
    output := COALESCE(NULLIF(output, ''), 'user');
    IF pg_catalog.char_length(output) < 3 THEN output := output || 'user'; END IF;
  END IF;
  RETURN output;
END;
$$;
REVOKE ALL ON FUNCTION zippy_internal.username_base(text) FROM PUBLIC, anon, authenticated;

CREATE FUNCTION zippy_internal.next_numbered_username(input_name text)
RETURNS text
LANGUAGE plpgsql VOLATILE SET search_path = ''
AS $$
DECLARE
  stem text := zippy_internal.username_base(COALESCE(input_name,''));
  seq integer;
  candidate text;
BEGIN
  LOOP
    INSERT INTO zippy_internal.username_counters AS c (base,last_number)
      VALUES (stem,1)
      ON CONFLICT (base) DO UPDATE SET last_number=c.last_number+1
        WHERE c.last_number < 99999
      RETURNING last_number INTO seq;
    IF NOT FOUND THEN
      RAISE EXCEPTION 'All 99999 usernames for this name are taken' USING ERRCODE='22023';
    END IF;
    candidate := stem || pg_catalog.lpad(seq::text,5,'0');
    IF NOT EXISTS (SELECT 1 FROM public.zippy_profiles WHERE pg_catalog.lower(username)=candidate) THEN
      RETURN candidate;
    END IF;
  END LOOP;
END;
$$;
REVOKE ALL ON FUNCTION zippy_internal.next_numbered_username(text) FROM PUBLIC, anon, authenticated;

-- Existing SECURITY DEFINER Auth trigger remains restricted to its original owner.
-- Atomic counter and unique index cover concurrent registrations and manual username edits.
CREATE OR REPLACE FUNCTION public.zippy_new_user()
RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$
DECLARE
  display text := COALESCE(NULLIF(pg_catalog.btrim(pg_catalog.left(NEW.raw_user_meta_data->>'display_name',80)),''),'Пользователь');
  candidate text;
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.zippy_profiles WHERE id=NEW.id) THEN
    LOOP
      candidate := zippy_internal.next_numbered_username(display);
      INSERT INTO public.zippy_profiles (id,display_name,username)
        VALUES (NEW.id,display,candidate)
        ON CONFLICT DO NOTHING;
      IF FOUND OR EXISTS (SELECT 1 FROM public.zippy_profiles WHERE id=NEW.id) THEN EXIT; END IF;
    END LOOP;
  END IF;
  INSERT INTO public.zippy_roles (user_id,role) VALUES (NEW.id,'user') ON CONFLICT (user_id) DO NOTHING;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.zippy_new_user() FROM PUBLIC, anon, authenticated;

-- Populate existing profiles with no assigned username, in registration order.
DO $$
DECLARE
  p record;
  candidate text;
BEGIN
  FOR p IN SELECT id,display_name FROM public.zippy_profiles WHERE username IS NULL OR pg_catalog.btrim(username)='' ORDER BY created_at NULLS LAST,id LOOP
    LOOP
      candidate := zippy_internal.next_numbered_username(p.display_name);
      BEGIN
        UPDATE public.zippy_profiles SET username=candidate WHERE id=p.id AND (username IS NULL OR pg_catalog.btrim(username)='');
        EXIT;
      EXCEPTION WHEN unique_violation THEN
        -- A concurrent manual update claimed this candidate; try the next number.
      END;
    END LOOP;
  END LOOP;
END;
$$;
ALTER TABLE public.zippy_profiles ALTER COLUMN username SET NOT NULL;
ALTER TABLE public.zippy_profiles ADD CONSTRAINT zippy_profiles_username_format CHECK (username ~ '^[A-Za-z0-9_]{3,32}$');

-- Exercise the full trigger using synthetic rows in a rolled-back subtransaction.
DO $$
DECLARE
  a uuid := gen_random_uuid();
  b uuid := gen_random_uuid();
  base_ text := 'zippytest' || pg_catalog.translate(pg_catalog.replace(a::text,'-',''),'0123456789','abcdefghij');
  test_name text := pg_catalog.left(base_,27);
  ua text;
  ub text;
BEGIN
  IF zippy_internal.username_base('Григорий') <> 'grigory' OR zippy_internal.username_base('Данил') <> 'danil' OR zippy_internal.username_base('José') <> 'jose' THEN
    RAISE EXCEPTION 'Transliteration test failed';
  END IF;
  BEGIN
    INSERT INTO auth.users (id,raw_user_meta_data) VALUES (a,pg_catalog.jsonb_build_object('display_name',test_name)),(b,pg_catalog.jsonb_build_object('display_name',test_name));
    SELECT username INTO ua FROM public.zippy_profiles WHERE id=a;
    SELECT username INTO ub FROM public.zippy_profiles WHERE id=b;
    IF ua IS DISTINCT FROM test_name||'00001' OR ub IS DISTINCT FROM test_name||'00002' THEN RAISE EXCEPTION 'Username sequence test failed'; END IF;
    IF (SELECT count(*) FROM public.zippy_roles WHERE user_id IN (a,b))<>2 THEN RAISE EXCEPTION 'Role trigger test failed'; END IF;
    UPDATE zippy_internal.username_counters SET last_number=99998 WHERE base=test_name;
    IF zippy_internal.next_numbered_username(test_name)<>test_name||'99999' THEN RAISE EXCEPTION 'Upper bound test failed'; END IF;
    BEGIN
      PERFORM zippy_internal.next_numbered_username(test_name);
      RAISE EXCEPTION 'Limit test failed';
    EXCEPTION WHEN SQLSTATE '22023' THEN NULL;
    END;
    RAISE EXCEPTION USING ERRCODE='ZP001', MESSAGE='Rollback synthetic test accounts';
  EXCEPTION WHEN SQLSTATE 'ZP001' THEN NULL;
  END;
END;
$$;
