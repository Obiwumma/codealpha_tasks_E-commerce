/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from 'react';
import PitchLines from './PitchLines';

interface Props {
  image: string;
  kicker: string;
  headline: ReactNode;
  children: ReactNode;
}

/** Split-screen layout shared by sign in / register. */
export default function AuthShell({ image, kicker, headline, children }: Props) {
  return (
    <div className="grid min-h-[calc(100svh-6.5rem)] lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-ink-2 lg:block">
        <img src={image} alt="" className="absolute inset-0 h-full w-full scale-105 object-cover opacity-60" />
        <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/40 to-pitch-deep/40" />
        <PitchLines className="text-white/[0.08]" />
        <div className="absolute right-12 bottom-12 left-12">
          <p className="eyebrow animate-rise text-volt">{kicker}</p>
          <h2 className="kit-type mt-4 animate-rise text-7xl [animation-delay:80ms] xl:text-8xl">{headline}</h2>
        </div>
      </div>

      <div className="turf grain relative flex items-center justify-center px-4 py-16 lg:bg-ink lg:bg-none">
        <div className="relative w-full max-w-md animate-rise [animation-delay:120ms]">{children}</div>
      </div>
    </div>
  );
}
