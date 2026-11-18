import { z } from 'zod';

export function requireAdminRole(isAdmin: unknown) {
  if (isAdmin !== true) throw new Error('Administrator access required.');
}

export const reviewInput = z.object({
  id: z.string().uuid(),
  decision: z.enum(['approved', 'rejected']),
  note: z.string().trim().min(3, 'Enter a review note.').max(500),
});

export const creditInput = z.object({
  userId: z.string().uuid(),
  paymentId: z.string().trim().regex(/^\d{1,30}$/, 'Enter a valid NOWPayments payment ID.'),
  note: z.string().trim().min(3, 'Enter a payment review note.').max(500),
});

export function requireUncreditedPayment(status: string, credited: number) {
  if (status !== 'finished') throw new Error('NOWPayments has not confirmed this payment as finished.');
  if (credited > 0) throw new Error('This payment has already been credited.');
}

export function requireMatchingPayment(payment: { payment_id: string; order_id?: string | undefined; pay_currency: string; price_currency: string; price_amount: number; pay_amount: number }, deposit: { id: string; user_id: string; payment_id: string | null; pay_currency: string; requested_usd: number | string; pay_amount: number | string | null }, userId: string) {
  if (deposit.user_id !== userId || payment.payment_id !== deposit.payment_id || payment.order_id !== deposit.id || payment.pay_currency !== deposit.pay_currency || payment.price_currency !== 'usd' || payment.price_amount !== Number(deposit.requested_usd) || payment.pay_amount !== Number(deposit.pay_amount)) throw new Error('Payment details do not match this account’s deposit.');
}