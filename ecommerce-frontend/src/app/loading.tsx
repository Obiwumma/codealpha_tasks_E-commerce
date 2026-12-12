import { BallIcon } from './components/Icons';

export default function Loading() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-5" role="status">
      <div className="relative">
        <BallIcon size={48} className="animate-bounce text-volt" />
        <span className="absolute -bottom-2 left-1/2 h-1.5 w-10 -translate-x-1/2 animate-pulse rounded-full bg-black/60 blur-sm" />
      </div>
      <p className="eyebrow text-[0.7rem] text-steel">Warming up…</p>
    </div>
  );
}
