import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { Eye, EyeOff, ArrowLeft, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { lovable } from '@/integrations/lovable';
import { useAuthSession } from '@/components/auth-session';
import { loginSchema, signupSchema, signupNeedsConfirmation } from '@/lib/account-validation';

export type AccountMode = 'login' | 'signup' | 'forgot' | 'reset';
const titles = { login: 'Welcome Back', signup: 'Create Account', forgot: 'Forgot Password?', reset: 'Reset Password' };
const subtitles = { login: 'Sign in to your trading account', signup: 'Join thousands of successful traders', forgot: 'Enter your email to reset your password', reset: 'Choose a new password for your account' };

export function AccountForm({ mode }: { mode: AccountMode }) {
  const navigate = useNavigate();
  const { user, loading } = useAuthSession();
  const [step, setStep] = useState(1);
  const [busy, setBusy] = useState(false);
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [recovery, setRecovery] = useState(false);
  const [values, setValues] = useState({ first_name: '', last_name: '', email: '', phone: '', country: '', timezone: 'UTC', password: '', confirm_password: '', terms_accepted: false, marketing_opt_in: false });
  useEffect(() => {
    if (mode === 'reset') {
      const isRecovery = new URLSearchParams(window.location.hash.slice(1)).get('type') === 'recovery';
      if (isRecovery) sessionStorage.setItem('novextrade-recovery', 'true');
      setRecovery(isRecovery || sessionStorage.getItem('novextrade-recovery') === 'true');
    }
    if (!loading && user && (mode === 'login' || mode === 'signup')) void navigate({ to: '/dashboard', replace: true });
  }, [user, loading, mode, navigate]);
  const update = (key: keyof typeof values, value: string | boolean) => setValues(previous => ({ ...previous, [key]: value }));
  async function social(provider: 'google' | 'apple') {
    setBusy(true); setError('');
    try {
      const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: `${window.location.origin}/login` });
      if (result.error) throw result.error;
      if (!result.redirected) await navigate({ to: '/dashboard' });
    } catch (err) { setError(err instanceof Error ? err.message : 'Unable to sign in. Please try again.'); }
    finally { setBusy(false); }
  }
  async function submit(event: FormEvent) {
    event.preventDefault(); setError(''); setMessage('');
    if (mode === 'signup' && step === 1) { setStep(2); return; }
    setBusy(true);
    try {
      if (mode === 'signup') {
        const parsed = signupSchema.safeParse(values);
        if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? 'Check your details.');
        const { email, password, confirm_password: _confirmation, ...profile } = parsed.data;
        const { data, error: signupError } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/login`, data: profile } });
        if (signupError) throw signupError;
        if (signupNeedsConfirmation(data.session)) setMessage('Check your email to confirm your account, then sign in.');
        else await navigate({ to: '/dashboard' });
      } else if (mode === 'login') {
        const parsed = loginSchema.safeParse(values);
        if (!parsed.success) throw new Error('Enter a valid email and password.');
        const { error: loginError } = await supabase.auth.signInWithPassword(parsed.data);
        if (loginError) throw loginError;
        await navigate({ to: '/dashboard' });
      } else if (mode === 'forgot') {
        const email = loginSchema.shape.email.safeParse(values.email);
        if (!email.success) throw new Error('Enter a valid email address.');
        const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.data, { redirectTo: `${window.location.origin}/reset-password` });
        if (resetError) throw resetError;
        setMessage('If an account exists for this email, you will receive a password reset link.');
      } else {
        if (!recovery || !user) throw new Error('This reset link is invalid or expired. Request a new one.');
        if (values.password.length < 8) throw new Error('Use at least 8 characters.');
        if (values.password !== values.confirm_password) throw new Error('Passwords do not match.');
        const { error: updateError } = await supabase.auth.updateUser({ password: values.password });
        if (updateError) throw updateError;
        sessionStorage.removeItem('novextrade-recovery');
        setMessage('Your password has been updated.');
      }
    } catch (err) { setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.'); }
    finally { setBusy(false); }
  }
  function field(key: keyof typeof values, label: string, type = 'text') {
    const passwordField = type === 'password';
    return <div className="space-y-2"><label htmlFor={key} className="text-sm font-medium">{label}</label><div className="relative"><input id={key} name={key} type={passwordField && visible ? 'text' : type} value={String(values[key])} onChange={event => update(key, event.target.value)} required maxLength={passwordField ? 128 : key === 'phone' ? 30 : 255} autoComplete={key === 'password' ? mode === 'login' ? 'current-password' : 'new-password' : key === 'email' ? 'email' : key === 'first_name' ? 'given-name' : key === 'last_name' ? 'family-name' : key === 'phone' ? 'tel' : 'off'} className="account-input" />{passwordField && <Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1 text-account-muted hover:bg-account-field hover:text-account-text" aria-label={visible ? 'Hide password' : 'Show password'} onClick={() => setVisible(value => !value)}>{visible ? <EyeOff /> : <Eye />}</Button>}</div></div>;
  }
  return <main className="account-page"><Button asChild variant="ghost" className="account-back"><Link to="/"><ArrowLeft /> Back to home</Link></Button><section className="account-panel" aria-label={titles[mode]}><div className="account-mark" aria-label="NovexTrade">N</div><p className="mt-3 text-center font-bold text-account-text">NovexTrade</p><h1 className="mt-5 text-center text-3xl font-bold">{titles[mode]}</h1><p className="mt-2 text-center text-sm text-account-muted">{subtitles[mode]}</p>
    {mode === 'signup' && <div className="my-6 flex items-center justify-center gap-3" aria-label={`Step ${step} of 2`}><span className="account-step active">1</span><span className="h-px w-12 bg-account-border" /><span className={`account-step ${step === 2 ? 'active' : ''}`}>2</span></div>}
    {(mode === 'login' || mode === 'signup' && step === 1) && <div className="mt-7 space-y-3"><Button variant="outline" className="account-social" disabled={busy} onClick={() => social('google')}><span className="font-bold text-account-link">G</span>Continue with Google</Button><Button variant="outline" className="account-social" disabled={busy} onClick={() => social('apple')}>Continue with Apple</Button><div className="flex items-center gap-4 py-3 text-xs text-account-muted"><span className="h-px flex-1 bg-account-border" />Or continue with email<span className="h-px flex-1 bg-account-border" /></div></div>}
    {error && <p role="alert" className="mt-5 rounded-md border border-account-error/40 bg-account-error/10 p-3 text-sm text-account-error">{error}</p>}
    {message ? <div role="status" className="mt-6 space-y-5"><p className="text-center text-account-success">{message}</p><Button asChild className="account-primary"><Link to={mode === 'reset' ? '/account' : '/login'}>{mode === 'reset' ? 'Continue to account' : 'Back to Sign In'}</Link></Button></div> : <form className="mt-6 space-y-5" onSubmit={submit}>
      {mode === 'signup' && <><div className="grid grid-cols-1 gap-4 sm:grid-cols-2">{field('first_name', 'First Name')}{field('last_name', 'Last Name')}</div></>}
      {mode !== 'reset' && field('email', mode === 'signup' ? 'Email Address' : 'Email', 'email')}
      {mode === 'signup' && step === 2 && <>{field('phone', 'Phone Number', 'tel')}<div className="grid grid-cols-1 gap-4 sm:grid-cols-2"><div className="space-y-2"><label htmlFor="country" className="text-sm font-medium">Country</label><select id="country" className="account-input" required value={values.country} onChange={event => update('country', event.target.value)}><option value="">Select country</option>{['United States','Canada','United Kingdom','Germany','France','Australia','Japan','Kenya','Nigeria','South Africa','India','United Arab Emirates'].map(country => <option key={country}>{country}</option>)}</select></div><div className="space-y-2"><label htmlFor="timezone" className="text-sm font-medium">Timezone</label><select id="timezone" className="account-input" value={values.timezone} onChange={event => update('timezone', event.target.value)}>{['UTC','America/New_York','America/Los_Angeles','America/Toronto','Europe/London','Europe/Berlin','Europe/Paris','Africa/Nairobi','Africa/Lagos','Africa/Johannesburg','Asia/Dubai','Asia/Kolkata','Asia/Tokyo','Australia/Sydney'].map(zone => <option key={zone}>{zone}</option>)}</select></div></div></>}
      {(mode === 'login' || mode === 'reset' || mode === 'signup' && step === 2) && field('password', mode === 'reset' ? 'New Password' : 'Password', 'password')}
      {(mode === 'reset' || mode === 'signup' && step === 2) && field('confirm_password', 'Confirm Password', 'password')}
      {mode === 'login' && <div className="text-right"><Link to="/forgot-password" className="account-link text-sm">Forgot password?</Link></div>}
      {mode === 'signup' && step === 2 && <div className="space-y-3 text-sm text-account-muted"><label className="flex items-start gap-3"><input type="checkbox" className="mt-1" checked={values.terms_accepted} onChange={event => update('terms_accepted', event.target.checked)} /> <span>I agree to the <a className="account-link" href="/terms" target="_blank" rel="noreferrer">Terms of Service</a> and <a className="account-link" href="/privacy" target="_blank" rel="noreferrer">Privacy Policy</a></span></label><label className="flex items-start gap-3"><input type="checkbox" className="mt-1" checked={values.marketing_opt_in} onChange={event => update('marketing_opt_in', event.target.checked)} /><span>I want to receive trading insights and market updates</span></label></div>}
      <Button type="submit" className="account-primary" disabled={busy || mode === 'reset' && (!recovery || !user)}>{busy && <Loader2 className="animate-spin" />}{busy ? 'Please wait…' : mode === 'signup' ? step === 1 ? 'Continue' : 'Create Account' : mode === 'login' ? 'Sign In' : mode === 'forgot' ? 'Send Reset Link' : 'Update Password'}</Button>
      {mode === 'signup' && step === 2 && <Button type="button" variant="ghost" className="w-full text-account-muted hover:bg-account-field" onClick={() => setStep(1)}><ArrowLeft />Back</Button>}
    </form>}
    {mode === 'reset' && !recovery && <p className="mt-4 text-center text-sm text-account-muted">Open the reset link from your email, or <Link className="account-link" to="/forgot-password">request a new link</Link>.</p>}
    <p className="mt-6 text-center text-sm text-account-muted">{mode === 'signup' ? <>Already have an account? <Link to="/login" className="account-link">Sign in</Link></> : mode === 'login' ? <>Don't have an account? <Link to="/signup" className="account-link">Sign up</Link></> : <Link to="/login" className="account-link">Back to Sign In</Link>}</p>
    {mode === 'login' && <p className="mt-6 text-center text-xs leading-5 text-account-muted">By signing in, you agree to our <a className="account-link" href="/terms" target="_blank" rel="noreferrer">Terms of Service</a> and <a className="account-link" href="/privacy" target="_blank" rel="noreferrer">Privacy Policy</a></p>}
  </section></main>;
}