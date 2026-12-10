import { createFileRoute, Link } from '@tanstack/react-router';
import { useState } from 'react';
import { LogOut, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuthSession, useSignOut } from '@/components/auth-session';
import { supabase } from '@/integrations/supabase/client';
export const Route = createFileRoute('/_authenticated/account')({
  head: () => ({ meta: [{ title: 'Your Account | NovexTrade' }, { name: 'description', content: 'View your NovexTrade account details.' }, { property: 'og:title', content: 'Your Account | NovexTrade' }, { property: 'og:description', content: 'View your NovexTrade account details.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  loader: async () => { const { data, error } = await supabase.from('profiles').select('*').maybeSingle(); if (error) throw error; return data ?? { first_name: null, last_name: null, phone: null, country: null, timezone: 'UTC' }; },
  component: Account,
});
function Account() {
  const profile = Route.useLoaderData();
  const { user } = useAuthSession();
  const signOut = useSignOut();
  const [error, setError] = useState('');
  return <main className="account-page"><Button asChild variant="ghost" className="account-back"><Link to="/"><ArrowLeft />Back to home</Link></Button><section className="account-panel"><div className="account-mark" aria-label="NovexTrade">N</div><p className="mt-3 text-center font-bold text-account-text">NovexTrade</p><h1 className="mt-6 text-center text-3xl font-bold">Your Account</h1><p className="mt-2 text-center text-account-muted">Welcome{profile.first_name ? `, ${profile.first_name}` : ''}</p><dl className="mt-8 divide-y divide-account-border">{[['Name', [profile.first_name,profile.last_name].filter(Boolean).join(' ') || '—'],['Email',user?.email || '—'],['Phone Number',profile.phone || '—'],['Country',profile.country || '—'],['Timezone',profile.timezone]].map(([label,value]) => <div key={label} className="py-4"><dt className="text-xs text-account-muted">{label}</dt><dd className="mt-1 break-words">{value}</dd></div>)}</dl>{error && <p role="alert" className="text-account-error">{error}</p>}<Button className="account-primary mt-6" onClick={async () => { try { await signOut(); } catch { setError('Unable to sign out. Please try again.'); } }}><LogOut />Sign Out</Button></section></main>;
}