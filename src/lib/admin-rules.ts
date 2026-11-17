import { z } from 'zod';

export function requireAdminRole(isAdmin: unknown) {
  if (isAdmin !== true) throw new Error('Administrator access required.');
}

export const reviewInput = z.object({
  id: z.string().uuid(),
  decision: z.enum(['approved', 'rejected']),
  note: z.string().trim().min(3, 'Enter a review note.').max(500),
});