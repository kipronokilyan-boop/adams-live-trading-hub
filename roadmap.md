# Reliability
- [ ] Fix the Vercel dashboard crash: missing SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY server settings; local signed-in dashboard verified, but the connected Vercel account exposes no accessible project.
- [ ] Replace the Vercel token with Full Account scope: project/team-scoped token validation returns Vercel's "User not found" error at the connector's account check.

# Administration
- [x] Add verified NOWPayments credit adjustments with reference, review note, duplicate protection and atomic audit history; administrator unpaid-payment and wrong-owner rejection verified, 24 tests passed.
- [ ] Verify successful admin credit and wallet readback; blocked by no finished, uncredited NOWPayments deposit (existing settled deposits are already credited).
- [x] Create requested admin login, protected oversight dashboard, withdrawal reviews and audit history; verified admin login, all tabs, mobile layout, and ordinary-user denial.

# Trading workflow references
- [x] Restore deposits and withdrawals; remove test wording; bot results stay out of wallet balances.
- [ ] Refine signed-in app typography, surfaces, navigation and phone layouts without changing trading or deposit rules.
- [x] Analyze uploaded screenshots and video for GainwiseFX bot setup, execution, deposit, and withdrawal flows.
- [ ] Implement reference-matched real trading and owner-approved withdrawals; waiting for the trading execution service and strategy rules.
- [x] Connect NOWPayments deposits: network/amount selection, address and QR, authenticated payment checks, signed callbacks and wallet history; real unpaid TRC20 request verified.
- [ ] Verify live deposit settlement: publish the callback, confirm NOWPayments brokerage approval, then fund an approved small payment; no funds were transferred during testing.

# About, Contact, and NovexTrade
- [ ] Remove signup email confirmation: user must enable Auto-confirm email in Auth settings; current unrelated security settings could not be read safely.
- [x] Import and carefully compare the original About and Contact pages.
- [x] Rename the site NovexTrade across all pages and account screens.
- [x] Verify navigation and appearance on desktop and phone.
- [ ] Connect message delivery, live chat, and newsletter: presentation copied only; delivery services are not configured.

# Signup and signin
- [x] Match original account fields and styling from available website source.
- [x] Connect email signup, confirmation, signin, and signout.
- [x] Store each user's profile privately.
- [ ] Complete confirmed-account signin and profile readback: requires a real confirmed account; test-account creation is unavailable.