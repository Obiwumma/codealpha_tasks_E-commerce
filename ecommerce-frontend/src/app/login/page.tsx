'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { API_URL } from '../lib/api';
import { useAuthStore } from '../store/authStore';
import { toast } from '../store/toastStore';
import AuthShell from '../components/AuthShell';
import { ArrowRightIcon, BallIcon } from '../components/Icons';

export default function SignInPage() {
  return (
    <AuthShell
      image="https://i.pinimg.com/736x/fb/77/b8/fb77b8e004022ba816c40c8d2e37005d.jpg"
      kicker="Back in the dressing room"
      headline={
        <>
          Suit up.
          <br />
          <span className="outline-type">Step out.</span>
        </>
      }
    >
      <Suspense>
        <SignInForm />
      </Suspense>
    </AuthShell>
  );
}

function SignInForm() {
  const router = useRouter();
  const params = useSearchParams();
  const setAuthData = useAuthStore((state) => state.login);
  const justRegistered = params.get('registered') === 'true';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Authentication failed');

      setAuthData(data.user, data.token);
      toast({ title: `Welcome back, ${data.user?.name ?? 'legend'}`, tone: 'success' });
      router.push('/');
    } catch (err) {
      setError(
        err instanceof TypeError
          ? 'Couldn’t reach the server. The API may be waking up; try again in a few seconds.'
          : err instanceof Error
            ? err.message
            : 'An unexpected error occurred',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <p className="eyebrow text-volt">Sign in</p>
      <h1 className="kit-type mt-3 text-6xl">Welcome back</h1>
      <p className="mt-3 text-steel">Track orders and check out faster.</p>

      {justRegistered && (
        <p className="mt-6 border border-volt/40 bg-volt/10 p-3 text-sm text-volt">
          Account created. Sign in to pull on your first kit.
        </p>
      )}

      <form onSubmit={handleSignIn} className="mt-8 flex flex-col gap-4">
        {error && (
          <div role="alert" className="border border-flare/50 bg-flare/10 p-3 text-sm text-flare">
            {error}
          </div>
        )}

        <label className="block">
          <span className="eyebrow mb-2 block text-[0.65rem] text-chalk/60">Email</span>
          <input
            className="field"
            id="email"
            name="email"
            autoComplete="email"
            placeholder="you@email.com"
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <label className="block">
          <span className="eyebrow mb-2 flex justify-between text-[0.65rem] text-chalk/60">
            Password
            <button
              type="button"
              onClick={() => {
                setEmail('johndoe@email.com');
                setPassword('pass1234');
              }}
              className="normal-case tracking-normal text-volt hover:underline"
            >
              Use test account
            </button>
          </span>
          <input
            className="field"
            id="password"
            name="password"
            autoComplete="current-password"
            placeholder="••••••••"
            required
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>

        <button
          disabled={loading}
          type="submit"
          className="group mt-4 flex h-14 items-center justify-center gap-3 bg-volt text-ink transition-colors hover:bg-chalk disabled:cursor-wait disabled:opacity-80"
        >
          {loading ? <BallIcon size={20} className="animate-spin text-ink" /> : null}
          <span className="kit-type text-xl">{loading ? 'Signing in…' : 'Sign in'}</span>
          {!loading && <ArrowRightIcon className="transition-transform group-hover:translate-x-1" />}
        </button>

        <p className="mt-2 text-center text-sm text-steel">
          New to the squad?{' '}
          <Link href="/register" className="font-semibold text-chalk underline decoration-volt underline-offset-4 hover:text-volt">
            Create an account
          </Link>
        </p>
      </form>
    </>
  );
}
