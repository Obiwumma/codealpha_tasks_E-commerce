import Link from 'next/link';
import PitchLines from './components/PitchLines';
import { ArrowRightIcon } from './components/Icons';

export default function NotFound() {
  return (
    <section className="turf grain relative overflow-hidden">
      <PitchLines className="text-white/[0.06]" />
      <div className="relative mx-auto flex min-h-[75vh] max-w-3xl flex-col items-center justify-center px-4 text-center">
        <p className="eyebrow animate-rise text-flare">Offside</p>
        <h1 className="kit-type mt-4 animate-rise text-[clamp(8rem,28vw,18rem)] [animation-delay:80ms]">
          4<span className="text-volt">0</span>4
        </h1>
        <p className="kit-type animate-rise text-3xl [animation-delay:160ms]">This page is out of play</p>
        <p className="mt-3 max-w-md animate-rise text-chalk/70 [animation-delay:220ms]">
          The kit or page you were looking for has left the pitch. Let&apos;s get you back in the game.
        </p>
        <div className="mt-10 flex animate-rise flex-wrap justify-center gap-3 [animation-delay:300ms]">
          <Link href="/shop" className="group flex items-center gap-3 bg-volt px-8 py-4 text-ink hover:bg-chalk">
            <span className="kit-type text-xl">Back to the kit room</span>
            <ArrowRightIcon className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link href="/" className="kit-type border border-chalk/30 px-8 py-4 text-xl hover:border-chalk">
            Home
          </Link>
        </div>
      </div>
    </section>
  );
}
