'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { API_URL } from '../lib/api';
import AuthShell from '../components/AuthShell';
import { ArrowRightIcon, BallIcon } from '../components/Icons';

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim() || undefined, email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Failed to register');
      router.push('/login?registered=true');
    } catch (err) {
      setError(
        err instanceof TypeError
          ? 'Couldn’t reach the server. Try again in a few seconds.'
          : err instanceof Error
            ? err.message
            : 'An unexpected error occurred',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      image="https://i.pinimg.com/1200x/3b/2b/20/3b2b20b5364bb5cad0b518e8889d3637.jpg"
      kicker="Your name on the team sheet"
      headline={
        <>
          Join the
          <br />
          <span className="outline-type">squad.</span>
        </>
      }
    >
      <p className="eyebrow text-volt">Register</p>
      <h1 className="kit-type mt-3 text-6xl">Create account</h1>
      <p className="mt-3 text-steel">Save your details, follow your orders, check out faster.</p>

      <form onSubmit={handleRegister} className="mt-8 flex flex-col gap-4">
        {error && (
          <div role="alert" className="border border-flare/50 bg-flare/10 p-3 text-sm text-flare">
            {error}
          </div>
        )}

        <label className="block">
          <span className="eyebrow mb-2 block text-[0.65rem] text-chalk/60">Name (as on the back of the shirt)</span>
          <input
            className="field"
            autoComplete="name"
            placeholder="e.g. Okafor"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        <label className="block">
          <span className="eyebrow mb-2 block text-[0.65rem] text-chalk/60">Email</span>
          <input
            type="email"
            autoComplete="email"
            placeholder="you@email.com"
            required
            className="field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="eyebrow mb-2 block text-[0.65rem] text-chalk/60">Password</span>
            <input
              type="password"
              autoComplete="new-password"
              placeholder="8+ characters"
              required
              className="field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          <label className="block">
            <span className="eyebrow mb-2 block text-[0.65rem] text-chalk/60">Confirm</span>
            <input
              type="password"
              autoComplete="new-password"
              placeholder="Repeat password"
              required
              className="field"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="group mt-4 flex h-14 items-center justify-center gap-3 bg-volt text-ink transition-colors hover:bg-chalk disabled:cursor-wait disabled:opacity-80"
        >
          {loading && <BallIcon size={20} className="animate-spin text-ink" />}
          <span className="kit-type text-xl">{loading ? 'Signing you up…' : 'Create account'}</span>
          {!loading && <ArrowRightIcon className="transition-transform group-hover:translate-x-1" />}
        </button>

        <p className="mt-2 text-center text-sm text-steel">
          Already in the squad?{' '}
          <Link href="/login" className="font-semibold text-chalk underline decoration-volt underline-offset-4 hover:text-volt">
            Sign in
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
