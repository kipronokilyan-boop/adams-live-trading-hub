CREATE TABLE public.profiles (
 id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
 first_name text NOT NULL DEFAULT '' CHECK (char_length(first_name) <= 100),
 last_name text NOT NULL DEFAULT '' CHECK (char_length(last_name) <= 100),
 phone text NOT NULL DEFAULT '' CHECK (char_length(phone) <= 30),
 country text NOT NULL DEFAULT '' CHECK (char_length(country) <= 100),
 timezone text NOT NULL DEFAULT 'UTC' CHECK (char_length(timezone) <= 100),
 marketing_opt_in boolean NOT NULL DEFAULT false,
 terms_accepted_at timestamptz,
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, UPDATE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own profile" ON public.profiles FOR SELECT TO authenticated USING ((SELECT auth.uid()) = id);
CREATE POLICY "Users update own profile" ON public.profiles FOR UPDATE TO authenticated USING ((SELECT auth.uid()) = id) WITH CHECK ((SELECT auth.uid()) = id);
CREATE FUNCTION public.create_account_profile() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
 INSERT INTO public.profiles (id, first_name, last_name, phone, country, timezone, marketing_opt_in, terms_accepted_at)
 VALUES (NEW.id, left(coalesce(NEW.raw_user_meta_data->>'first_name',''),100), left(coalesce(NEW.raw_user_meta_data->>'last_name',''),100), left(coalesce(NEW.raw_user_meta_data->>'phone',''),30), left(coalesce(NEW.raw_user_meta_data->>'country',''),100), left(coalesce(NEW.raw_user_meta_data->>'timezone','UTC'),100), coalesce(NEW.raw_user_meta_data->>'marketing_opt_in','false') = 'true', CASE WHEN NEW.raw_user_meta_data->>'terms_accepted' = 'true' THEN now() ELSE NULL END);
 RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.create_account_profile() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER on_account_created AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.create_account_profile();