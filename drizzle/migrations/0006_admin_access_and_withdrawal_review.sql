CREATE TYPE public.app_role AS ENUM ('admin','user');
CREATE TABLE public.user_roles (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE, role public.app_role NOT NULL, UNIQUE(user_id,role));
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Read own roles" ON public.user_roles FOR SELECT TO authenticated USING ((select auth.uid())=user_id);
CREATE FUNCTION public.has_role(_user_id uuid,_role public.app_role) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$ SELECT EXISTS(SELECT 1 FROM public.user_roles WHERE user_id=_user_id AND role=_role) $$;
REVOKE ALL ON FUNCTION public.has_role(uuid,public.app_role) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid,public.app_role) TO authenticated,service_role;
CREATE TABLE public.admin_activity (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), actor_id uuid NOT NULL REFERENCES public.profiles(id), action text NOT NULL, target_id uuid NOT NULL, details text NOT NULL, created_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT ON public.admin_activity TO authenticated;
GRANT ALL ON public.admin_activity TO service_role;
ALTER TABLE public.admin_activity ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read activity" ON public.admin_activity FOR SELECT TO authenticated USING (public.has_role((select auth.uid()),'admin'));
CREATE FUNCTION public.review_withdrawal(p_id uuid,p_decision text,p_note text) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE w public.withdrawal_requests;
BEGIN
 IF NOT public.has_role(auth.uid(),'admin') THEN RAISE EXCEPTION 'Forbidden'; END IF;
 IF p_decision NOT IN ('approved','rejected') OR length(btrim(p_note))<3 OR length(p_note)>500 THEN RAISE EXCEPTION 'Invalid review'; END IF;
 SELECT * INTO w FROM public.withdrawal_requests WHERE id=p_id FOR UPDATE;
 IF NOT FOUND OR w.status<>'pending' THEN RAISE EXCEPTION 'Withdrawal is no longer pending'; END IF;
 PERFORM pg_advisory_xact_lock(hashtext(w.user_id::text));
 UPDATE public.withdrawal_requests SET status=p_decision,updated_at=now() WHERE id=p_id;
 INSERT INTO public.admin_activity(actor_id,action,target_id,details) VALUES(auth.uid(),'withdrawal_'||p_decision,p_id,btrim(p_note));
END $$;
REVOKE ALL ON FUNCTION public.review_withdrawal(uuid,text,text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.review_withdrawal(uuid,text,text) TO authenticated;
