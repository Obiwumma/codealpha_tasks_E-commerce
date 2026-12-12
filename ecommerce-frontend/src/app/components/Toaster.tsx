'use client';

/* eslint-disable @next/next/no-img-element */
import { useToastStore } from '../store/toastStore';
import { CheckIcon, CloseIcon } from './Icons';

export default function Toaster() {
  const toasts = useToastStore((s) => s.toasts);
  const dismiss = useToastStore((s) => s.dismiss);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-4 right-4 left-4 z-100 flex flex-col items-end gap-3 sm:left-auto"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          role="status"
          className="cut-corner pointer-events-auto flex w-full max-w-sm animate-toast items-center gap-4 border border-line bg-ink-2/95 p-3 pr-4 shadow-2xl shadow-black/60 backdrop-blur"
        >
          {t.image ? (
            <img src={t.image} alt="" className="h-14 w-14 shrink-0 bg-ink-3 object-contain" />
          ) : (
            <span
              className={`flex h-10 w-10 shrink-0 items-center justify-center ${
                t.tone === 'error' ? 'bg-flare text-white' : 'bg-volt text-ink'
              }`}
            >
              {t.tone === 'error' ? <CloseIcon size={18} /> : <CheckIcon size={18} />}
            </span>
          )}
          <div className="min-w-0 flex-1">
            <p className="kit-type text-lg leading-none text-chalk">{t.title}</p>
            {t.description && <p className="mt-1 truncate text-sm text-steel">{t.description}</p>}
          </div>
          <button
            onClick={() => dismiss(t.id)}
            aria-label="Dismiss notification"
            className="text-steel transition-colors hover:text-chalk"
          >
            <CloseIcon size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}
