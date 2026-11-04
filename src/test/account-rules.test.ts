import { describe, expect, it } from 'vitest';
import { signupNeedsConfirmation } from '@/lib/account-validation';
import { readFileSync } from 'node:fs';

describe('Email signup confirmation', () => {
  it('does not treat an unconfirmed signup as signed in', () => {
    expect(signupNeedsConfirmation(null)).toBe(true);
    expect(signupNeedsConfirmation({ user: { id: 'confirmed-user' } })).toBe(false);
  });
});

describe('Private profiles', () => {
  it('restricts profile reads and updates to the owner', () => {
    const migration = readFileSync('drizzle/migrations/0000_create_account_profiles.sql', 'utf8');
    expect(migration).toContain('FOR SELECT TO authenticated USING ((SELECT auth.uid()) = id)');
    expect(migration).toContain('FOR UPDATE TO authenticated USING ((SELECT auth.uid()) = id) WITH CHECK ((SELECT auth.uid()) = id)');
    expect(migration).toContain('ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY');
    expect(migration).not.toMatch(/GRANT.*ON public\.profiles TO anon/);
  });
});