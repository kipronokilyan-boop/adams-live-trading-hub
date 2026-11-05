CREATE TABLE public.withdrawal_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  network text NOT NULL CHECK (network IN ('btc','usdttrc20','usdterc20')),
  address text NOT NULL CHECK (char_length(address) BETWEEN 20 AND 120),
  amount_usd numeric(14,2) NOT NULL CHECK (amount_usd >= 10),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','paid','rejected')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.withdrawal_requests TO authenticated;
GRANT ALL ON public.withdrawal_requests TO service_role;
ALTER TABLE public.withdrawal_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Owners read withdrawals" ON public.withdrawal_requests FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE INDEX withdrawal_requests_user_idx ON public.withdrawal_requests(user_id, created_at DESC);

CREATE OR REPLACE FUNCTION public.request_withdrawal(p_network text, p_address text, p_amount numeric)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_user uuid := auth.uid(); v_avail numeric; v_id uuid;
BEGIN
  IF v_user IS NULL THEN RAISE EXCEPTION 'Not signed in'; END IF;
  PERFORM pg_advisory_xact_lock(hashtext(v_user::text));
  SELECT COALESCE((SELECT sum(amount_usd) FROM wallet_ledger WHERE user_id = v_user),0)
       - COALESCE((SELECT sum(amount_usd) FROM withdrawal_requests WHERE user_id = v_user AND status <> 'rejected'),0)
    INTO v_avail;
  IF p_amount > v_avail THEN RAISE EXCEPTION 'Insufficient balance'; END IF;
  INSERT INTO withdrawal_requests(user_id, network, address, amount_usd)
    VALUES (v_user, p_network, btrim(p_address), round(p_amount, 2)) RETURNING id INTO v_id;
  RETURN v_id;
END $$;
REVOKE ALL ON FUNCTION public.request_withdrawal(text,text,numeric) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.request_withdrawal(text,text,numeric) TO authenticated;