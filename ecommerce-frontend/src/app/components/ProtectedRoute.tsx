'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '../store/authStore';
import { useMounted } from '../hooks/useMounted';
import { BallIcon } from './Icons';

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const token = useAuthStore((state) => state.token);
  const mounted = useMounted();

  useEffect(() => {
    if (mounted && !token) router.replace('/login');
  }, [mounted, token, router]);

  if (!mounted || !token) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4">
        <BallIcon size={40} className="animate-bounce text-volt" />
        <p className="eyebrow text-[0.7rem] text-steel">Checking your pass…</p>
      </div>
    );
  }

  return <>{children}</>;
}
