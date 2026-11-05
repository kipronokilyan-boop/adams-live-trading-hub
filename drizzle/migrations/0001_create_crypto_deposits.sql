CREATE TABLE public.crypto_deposits (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 user_id uuid NOT NULL REFERENCES public.profiles(id),
 payment_id text UNIQUE,
 pay_currency text NOT NULL CHECK (pay_currency IN ('btc','usdttrc20','usdterc20')),
 requested_usd numeric(18,2) NOT NULL CHECK (requested_usd > 0),
 pay_amount numeric(30,12),
 pay_address text,
 status text NOT NULL DEFAULT 'creating',
 credited_usd numeric(18,2) NOT NULL DEFAULT 0,
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now(),
 expires_at timestamptz,
 creation_error text
);
GRANT SELECT ON public.crypto_deposits TO authenticated;
GRANT ALL ON public.crypto_deposits TO service_role;
ALTER TABLE public.crypto_deposits ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Owners read deposits" ON public.crypto_deposits FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
CREATE INDEX crypto_deposits_owner_created ON public.crypto_deposits(user_id, created_at DESC);
CREATE TABLE public.wallet_ledger (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 user_id uuid NOT NULL REFERENCES public.profiles(id),
 deposit_id uuid UNIQUE NOT NULL REFERENCES public.crypto_deposits(id),
 amount_usd numeric(18,2) NOT NULL CHECK (amount_usd > 0),
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.wallet_ledger TO authenticated;
GRANT ALL ON public.wallet_ledger TO service_role;
ALTER TABLE public.wallet_ledger ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Owners read wallet ledger" ON public.wallet_ledger FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
CREATE INDEX wallet_ledger_owner ON public.wallet_ledger(user_id);
CREATE OR REPLACE FUNCTION public.apply_deposit_status(p_payment_id text, p_status text, p_credit_usd numeric)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE d public.crypto_deposits; inserted_count integer;
BEGIN
 SELECT * INTO d FROM public.crypto_deposits WHERE payment_id = p_payment_id FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'Unknown payment'; END IF;
 IF d.credited_usd > 0 THEN RETURN false; END IF;
 IF p_status NOT IN ('waiting','confirming','confirmed','sending','partially_paid','finished','failed','refunded','expired','review') THEN RAISE EXCEPTION 'Invalid status'; END IF;
 IF p_status = 'finished' AND p_credit_usd > 0 AND p_credit_usd <= d.requested_usd THEN
  INSERT INTO public.wallet_ledger(user_id, deposit_id, amount_usd) VALUES (d.user_id, d.id, round(p_credit_usd,2)) ON CONFLICT (deposit_id) DO NOTHING;
  GET DIAGNOSTICS inserted_count = ROW_COUNT;
  UPDATE public.crypto_deposits SET status = 'finished', credited_usd = round(p_credit_usd,2), updated_at = now() WHERE id = d.id;
  RETURN inserted_count = 1;
 END IF;
 UPDATE public.crypto_deposits SET status = p_status, updated_at = now() WHERE id = d.id;
 RETURN false;
END;
$$;
REVOKE ALL ON FUNCTION public.apply_deposit_status(text,text,numeric) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.apply_deposit_status(text,text,numeric) TO service_role;