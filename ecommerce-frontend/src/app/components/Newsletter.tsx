'use client';

import { useState } from 'react';
import { ArrowRightIcon, CheckIcon } from './Icons';

/**
 * Team-sheet signup. UI only for now: there is no newsletter endpoint yet,
 * so this just confirms locally. Wire it to a POST endpoint when one exists.
 */
export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  if (joined) {
    return (
      <p className="flex items-center gap-3 border border-volt/40 bg-volt/10 px-4 py-3 text-sm text-volt">
        <CheckIcon size={18} /> You&apos;re on the team sheet. See you at kick-off.
      </p>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (email) setJoined(true);
      }}
      className="max-w-md"
    >
      <label htmlFor="newsletter" className="eyebrow text-[0.7rem] text-chalk/60">
        Join the team sheet: drops &amp; restocks
      </label>
      <div className="mt-3 flex">
        <input
          id="newsletter"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          className="field border-r-0"
        />
        <button
          type="submit"
          aria-label="Subscribe"
          className="flex shrink-0 items-center bg-volt px-5 text-ink transition-colors hover:bg-chalk"
        >
          <ArrowRightIcon />
        </button>
      </div>
    </form>
  );
}
