CREATE TABLE public.trading_test_accounts (user_id uuid PRIMARY KEY REFERENCES public.profiles(id), initial_usd numeric(18,2) NOT NULL, balance_usd numeric(18,2) NOT NULL CHECK(balance_usd >= 0));
GRANT SELECT ON public.trading_test_accounts TO authenticated;
GRANT ALL ON public.trading_test_accounts TO service_role;
ALTER TABLE public.trading_test_accounts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Owner reads test account" ON public.trading_test_accounts FOR SELECT TO authenticated USING(auth.uid()=user_id);
INSERT INTO public.trading_test_accounts(user_id, initial_usd, balance_usd) SELECT user_id, credited_usd, credited_usd FROM public.crypto_deposits WHERE payment_id='TEST-CREDIT-1000' AND credited_usd=1000;
CREATE TABLE public.trading_test_sessions (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL REFERENCES public.trading_test_accounts(user_id), symbol text NOT NULL, stake numeric(18,2) NOT NULL CHECK(stake>0), entry_price numeric NOT NULL CHECK(entry_price>0), last_price numeric NOT NULL CHECK(last_price>0), pnl numeric(18,2) NOT NULL DEFAULT 0, status text NOT NULL DEFAULT 'Running' CHECK(status IN ('Running','Paused','Stopped')), tp numeric, sl numeric, reason text, created_at timestamptz NOT NULL DEFAULT now(), closed_at timestamptz);
GRANT SELECT ON public.trading_test_sessions TO authenticated;
GRANT ALL ON public.trading_test_sessions TO service_role;
ALTER TABLE public.trading_test_sessions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Owner reads test sessions" ON public.trading_test_sessions FOR SELECT TO authenticated USING(auth.uid()=user_id);
CREATE UNIQUE INDEX one_active_test_session ON public.trading_test_sessions(user_id) WHERE status<>'Stopped';
CREATE FUNCTION public.settle_test_session(p_id uuid, p_price numeric, p_pnl numeric, p_status text, p_reason text) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE s public.trading_test_sessions;
BEGIN
SELECT * INTO s FROM public.trading_test_sessions WHERE id=p_id FOR UPDATE;
IF NOT FOUND OR s.status='Stopped' THEN RETURN; END IF;
IF p_status NOT IN ('Running','Paused','Stopped') OR p_price<=0 OR p_pnl < -s.stake THEN RAISE EXCEPTION 'Invalid test settlement'; END IF;
UPDATE public.trading_test_sessions SET last_price=p_price,pnl=round(p_pnl,2),status=p_status,reason=p_reason,closed_at=CASE WHEN p_status='Stopped' THEN now() ELSE NULL END WHERE id=p_id;
IF p_status='Stopped' THEN UPDATE public.trading_test_accounts SET balance_usd=greatest(0,balance_usd+round(p_pnl,2)) WHERE user_id=s.user_id; END IF;
END $$;
REVOKE ALL ON FUNCTION public.settle_test_session(uuid,numeric,numeric,text,text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.settle_test_session(uuid,numeric,numeric,text,text) TO service_role;
CREATE FUNCTION public.block_test_money_movement() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$ BEGIN RAISE EXCEPTION 'Deposits and withdrawals are disabled during account testing'; END $$;
CREATE TRIGGER block_withdrawals_during_tests BEFORE INSERT OR UPDATE ON public.withdrawal_requests FOR EACH ROW EXECUTE FUNCTION public.block_test_money_movement();
CREATE TRIGGER block_new_deposits_during_tests BEFORE INSERT ON public.crypto_deposits FOR EACH ROW EXECUTE FUNCTION public.block_test_money_movement();