import { z } from 'zod';

export const loginSchema = z.object({ email: z.string().trim().email().max(255), password: z.string().min(1).max(128) });
export const signupSchema = loginSchema.extend({
  first_name: z.string().trim().min(1, 'Enter your first name.').max(100),
  last_name: z.string().trim().min(1, 'Enter your last name.').max(100),
  phone: z.string().trim().min(1, 'Enter your phone number.').max(30),
  country: z.string().min(1, 'Choose your country.').max(100),
  timezone: z.string().min(1).max(100),
  password: z.string().min(8, 'Use at least 8 characters.').max(128),
  confirm_password: z.string(),
  terms_accepted: z.boolean().refine(value => value, 'Please accept the Terms of Service and Privacy Policy.'),
  marketing_opt_in: z.boolean(),
}).refine(value => value.password === value.confirm_password, { message: 'Passwords do not match.', path: ['confirm_password'] });

export function signupNeedsConfirmation(session: unknown) { return session == null; }