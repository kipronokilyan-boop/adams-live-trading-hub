# GainwiseFX workflow reference

## Evidence
Visually reviewed the uploaded 16-minute video using overview frames and closer transition samples, and all three uploaded screenshots. Audio was not transcribed. Displayed profits and balances are reference content, not evidence of real exchange execution or settlement. Never copy reference balances, payout addresses, or profit amounts into real user accounts.

## Deposit
- Wallet → Deposit Funds → Deposit Crypto.
- Bitcoin, USDT TRC20, USDT ERC20 choices; matching-network warning.
- Selected network shows address, copy action, QR code, and USD amount.
- Video around 03:00–03:36 demonstrates a $100 input; this is not a minimum.
- NovexTrade uses NOWPayments, not copied source wallet addresses. Credit only verified settled funds, with duplicate callbacks handled safely.

## Bot
- Around 06:54–08:20: select risk bot, pair and amount → save → Ready to Start → Start Bot.
- Low Risk description: conservative entries, tighter RSI threshold, fewer DCA layers.
- Medium Risk description: more aggressive entries, faster DCA stacking, higher activity.
- Running screen exposes Pause and Stop, execution logs, portfolio, stake, stake + P/L, completed sessions, P/L, ROI, last close, win rate, active position and bot mode.
- Pause is visible but not demonstrated. Source claims a 3-second background cycle; actual execution is not established.
- Stop around 11:36 resets configuration and selections. Source summary inconsistently calls a negative close take-profit while history calls it stop-loss; preserve accurate close reasons rather than copying that inconsistency.
- Screenshot shows automatic Take Profit Reached dialog with trading pair, stake, final P/L, new balance, date/time and closure reason, plus Done.
- Missing: strategy algorithm, exchange/execution provider, RSI/DCA parameters, risk limits, TP/SL interpretation, pause semantics, fees. Do not invent profitability or real trades.

## Withdrawal
- Around 12:18–13:48: Withdraw Funds → network → external address → amount → review currency, network fee, destination and net amount → irreversible-action warning → confirm → processing.
- $189 video amount and 5,510 USDT screenshot amount are examples, not limits.
- Video shows Pending history. Screenshot success dialog describes a submitted request, not necessarily a blockchain-completed payout.
- Another screenshot shows Approved USDT TRC20 withdrawal cards. Distinguish submitted, approved, processing and confirmed payout states.
- Missing: manual approval versus automatic payouts, fee rules, minimum/maximum, provider payout capabilities and review permissions.

## History and account sync
- Shared account balances across dashboard, wallet and bot.
- Desktop table; mobile transaction cards with currency, status, network/address, type, amount and timestamp.
- Search by symbol or ID, status selector and export.
- Source labels a rolling 30-day history; retain financial records durably and filter the view, rather than deleting ledger entries.

## Resolved requirements and remaining blockers
- User requires real trading and no extra explanatory interface writing; do not substitute undisclosed simulation.
- Withdrawal requests require the owner's approval before payout; approval alone is not confirmation of transfer.
- Real trading is blocked pending the trading service, access and actual strategy rules; screenshots/video cannot supply these.
- NOWPayments configuration and securely supplied credentials.