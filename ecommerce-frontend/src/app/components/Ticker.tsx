import { TICKER_MESSAGES } from '../lib/site';
import { BallIcon } from './Icons';

/** Stadium-LED style scrolling ribbon. */
export default function Ticker({ tone = 'volt' }: { tone?: 'volt' | 'dark' }) {
  const items = [...TICKER_MESSAGES, ...TICKER_MESSAGES];
  const styles = tone === 'volt' ? 'bg-volt text-ink' : 'bg-ink-2 text-chalk/80 border-y border-line';

  return (
    <div className={`relative overflow-hidden ${styles}`} aria-label="Store announcements">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[0, 1].map((dup) => (
          <ul key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
            {items.map((msg, i) => (
              <li key={`${dup}-${i}`} className="eyebrow flex items-center gap-6 px-6 py-2.5 text-[0.7rem]">
                {msg}
                <BallIcon size={12} className="opacity-70" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
