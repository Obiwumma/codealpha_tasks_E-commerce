'use client';

import Link from 'next/link';
import { useEffect } from 'react';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
      <span className="h-16 w-11 rotate-6 rounded-sm bg-flare shadow-[0_0_40px_rgba(255,75,43,0.5)]" aria-hidden />
      <p className="eyebrow mt-8 text-flare">Red card</p>
      <h1 className="kit-type mt-3 text-6xl md:text-7xl">Something went wrong</h1>
      <p className="mt-4 text-chalk/70">
        A foul in the backend. It&apos;s usually temporary, so try again and we&apos;ll restart play.
      </p>
      <div className="mt-8 flex gap-3">
        <button onClick={reset} className="kit-type bg-volt px-8 py-4 text-xl text-ink hover:bg-chalk">
          Try again
        </button>
        <Link href="/" className="kit-type border border-chalk/30 px-8 py-4 text-xl hover:border-chalk">
          Home
        </Link>
      </div>
    </section>
  );
}
