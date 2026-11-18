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