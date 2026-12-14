<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep account session state in one root provider with a single auth subscription; this keeps homepage controls synchronized with signin and signout.
- Use Cloud Auth for credentials and an owner-only profiles table for profile fields; this separates password security from user data.
- Keep imported public page markup in its own route, with isolated captured styles and session-aware account actions; this preserves source fidelity and working navigation.

- Keep crypto deposit credits in an owner-readable, server-written ledger and apply them atomically through a restricted reconciliation function; signed notifications and provider status must agree before funds become available.
- Call NOWPayments through its linked connector only on the server; never expose connection credentials or trust browser-reported payment success.
- Scope trading typography and visual refinements to the shared app shell, using locally hosted fonts and global semantic tokens; imported public and account pages retain their source styling.
- Bot sessions are recorded separately from the wallet ledger and never change wallet balances; deposits and withdrawals run normally (withdrawals need owner approval) until a real trading service is connected.
- Authorize admin operations through protected user_roles and a caller-scoped role check before loading privileged clients; withdrawal decisions are atomic and audited, and approval never implies a payout.
- Admin credit adjustments reconcile an existing owner-matched NOWPayments payment; never accept arbitrary credit amounts, and write the review audit atomically with the ledger credit.

- Share the deposit minimum constant between input validation and the deposit form to keep the enforced limit and displayed amount synchronized.
