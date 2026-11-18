CREATE FUNCTION public.admin_credit_verified_payment(p_actor_id uuid, p_user_id uuid, p_payment_id text, p_note text, p_status text, p_order_id text, p_currency text, p_price_currency text, p_requested numeric, p_expected numeric, p_paid numeric)
RETURNS numeric LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE d public.crypto_deposits; amount numeric;
BEGIN
 IF p_actor_id IS NULL OR NOT public.has_role(p_actor_id,'admin') THEN RAISE EXCEPTION 'Administrator access required'; END IF;
 IF p_note IS NULL OR length(btrim(p_note))<3 OR length(p_note)>500 THEN RAISE EXCEPTION 'Invalid review note'; END IF;
 SELECT * INTO d FROM public.crypto_deposits WHERE payment_id=p_payment_id FOR UPDATE;
 IF NOT FOUND OR d.user_id IS DISTINCT FROM p_user_id THEN RAISE EXCEPTION 'Payment does not belong to this account'; END IF;
 IF d.credited_usd<>0 OR EXISTS(SELECT 1 FROM public.wallet_ledger WHERE deposit_id=d.id) THEN RAISE EXCEPTION 'Payment already credited'; END IF;
 IF p_status IS DISTINCT FROM 'finished' OR p_order_id IS DISTINCT FROM d.id::text OR p_currency IS DISTINCT FROM d.pay_currency OR p_price_currency IS DISTINCT FROM 'usd' OR p_requested IS DISTINCT FROM d.requested_usd OR p_expected IS DISTINCT FROM d.pay_amount OR p_expected IS NULL OR p_expected<=0 OR p_paid IS NULL OR p_paid<p_expected OR p_paid::text IN ('NaN','Infinity','-Infinity') OR d.requested_usd<=0 THEN RAISE EXCEPTION 'Payment is not fully settled or does not match'; END IF;
 PERFORM pg_advisory_xact_lock(hashtext(d.user_id::text));
 amount := round(d.requested_usd,2);
 INSERT INTO public.wallet_ledger(user_id,deposit_id,amount_usd) VALUES(d.user_id,d.id,amount);
 UPDATE public.crypto_deposits SET status='finished',credited_usd=amount,updated_at=now() WHERE id=d.id;
 INSERT INTO public.admin_activity(actor_id,action,target_id,details) VALUES(p_actor_id,'verified_payment_credit',d.user_id,'Payment '||p_payment_id||'; USD '||amount::text||'; '||btrim(p_note));
 RETURN amount;
END $$;
REVOKE ALL ON FUNCTION public.admin_credit_verified_payment(uuid,uuid,text,text,text,text,text,text,numeric,numeric,numeric) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.admin_credit_verified_payment(uuid,uuid,text,text,text,text,text,text,numeric,numeric,numeric) TO service_role;