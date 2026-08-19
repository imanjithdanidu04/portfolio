'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Already signed in? Skip straight to the dashboard.
    supabase?.auth.getSession().then(({ data }) => {
      if (data.session) router.replace('/admin/dashboard');
    });
  }, [router]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!supabase) {
      setError(
        'Supabase is not connected yet. Add your project URL and anon key to .env.local first.'
      );
      return;
    }
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);
    if (error) {
      setError(error.message);
      return;
    }
    router.replace('/admin/dashboard');
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-board bg-grid px-6">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-sm rounded-sm border border-board-line bg-board-raised p-8"
      >
        <p className="label-tag mb-2">Admin access</p>
        <h1 className="mb-6 font-display text-2xl font-semibold text-ink">
          Sign in
        </h1>

        <label className="mb-1 block font-mono text-xs uppercase tracking-widest text-ink-muted">
          Email
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mb-4 w-full rounded-sm border border-board-line bg-board px-4 py-2.5 text-ink outline-none focus:border-signal"
        />

        <label className="mb-1 block font-mono text-xs uppercase tracking-widest text-ink-muted">
          Password
        </label>
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mb-6 w-full rounded-sm border border-board-line bg-board px-4 py-2.5 text-ink outline-none focus:border-signal"
        />

        {error && (
          <p className="mb-4 rounded-sm border border-copper/40 bg-copper/10 px-3 py-2 font-mono text-xs text-copper">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-sm bg-copper px-6 py-3 font-mono text-xs uppercase tracking-widest text-board transition-transform hover:scale-[1.01] disabled:opacity-60"
        >
          {loading ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </main>
  );
}
