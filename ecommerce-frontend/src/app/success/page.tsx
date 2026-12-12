'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useCartStore } from '../store/cartStore';
import PitchLines from '../components/PitchLines';
import { ArrowRightIcon, BallIcon } from '../components/Icons';

const CONFETTI_COLOURS = ['#d4ff3a', '#f3f3ec', '#1d7a4f', '#e9c46a', '#ff4b2b'];

// Deterministic pseudo-random so server and client markup match.
const confetti = Array.from({ length: 42 }, (_, i) => {
  const r = (n: number) => ((Math.sin(i * 9301 + n * 49297) + 1) / 2) % 1;
  return {
    left: `${r(1) * 100}%`,
    delay: `${r(2) * 1.8}s`,
    duration: `${2.6 + r(3) * 2.4}s`,
    rotate: `${r(4) * 360}deg`,
    colour: CONFETTI_COLOURS[i % CONFETTI_COLOURS.length],
    wide: r(5) > 0.5,
  };
});

export default function SuccessPage() {
  const clearCart = useCartStore((state) => state.clearCart);

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <section className="turf grain relative isolate overflow-hidden">
      <PitchLines className="text-white/[0.06]" />
      <style>{`
        @keyframes confetti-fall {
          0% { transform: translateY(-10vh) rotate(0deg); opacity: 1; }
          100% { transform: translateY(105vh) rotate(720deg); opacity: 0.2; }
        }
        @keyframes goal-pop {
          0% { transform: scale(0.4); opacity: 0; letter-spacing: -0.1em; }
          60% { transform: scale(1.08); opacity: 1; }
          100% { transform: scale(1); letter-spacing: 0; }
        }
      `}</style>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-0">
        {confetti.map((c, i) => (
          <span
            key={i}
            className="absolute top-0 block"
            style={{
              left: c.left,
              width: c.wide ? 10 : 6,
              height: c.wide ? 6 : 14,
              background: c.colour,
              transform: `rotate(${c.rotate})`,
              animation: `confetti-fall ${c.duration} ${c.delay} cubic-bezier(.3,.6,.5,1) forwards`,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto flex min-h-[80vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center">
        <BallIcon size={64} className="animate-float text-chalk" />
        <h1
          className="kit-type mt-6 text-[clamp(6rem,22vw,14rem)] text-volt"
          style={{ animation: 'goal-pop 0.9s cubic-bezier(.2,.9,.3,1.2) both' }}
        >
          Goal!
        </h1>
        <p className="kit-type -mt-2 animate-rise text-3xl [animation-delay:400ms] md:text-4xl">Payment successful</p>
        <p className="mt-4 max-w-md animate-rise text-chalk/70 [animation-delay:500ms]">
          Your order is in. We&apos;re getting your kit ready for dispatch. You&apos;ll find the receipt in your
          account.
        </p>
        <div className="mt-10 flex animate-rise flex-wrap justify-center gap-3 [animation-delay:600ms]">
          <Link href="/account" className="group flex items-center gap-3 bg-volt px-8 py-4 text-ink hover:bg-chalk">
            <span className="kit-type text-xl">View my orders</span>
            <ArrowRightIcon className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link href="/shop" className="kit-type border border-chalk/30 px-8 py-4 text-xl hover:border-chalk">
            Keep shopping
          </Link>
        </div>
      </div>
    </section>
  );
}
