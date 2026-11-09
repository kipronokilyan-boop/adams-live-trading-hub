DROP TRIGGER IF EXISTS block_withdrawals_during_tests ON public.withdrawal_requests;
DROP TRIGGER IF EXISTS block_new_deposits_during_tests ON public.crypto_deposits;
DROP TRIGGER IF EXISTS block_live_credits_during_tests ON public.wallet_ledger;
COMMENT ON FUNCTION public.block_test_money_movement() IS 'DEPRECATED: deposits and withdrawals restored';