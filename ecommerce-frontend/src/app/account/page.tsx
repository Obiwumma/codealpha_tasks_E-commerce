'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { API_URL } from '../lib/api';
import { formatPrice } from '../lib/format';
import { useAuthStore } from '../store/authStore';
import { useWishlistStore } from '../store/wishlistStore';
import ProtectedRoute from '../components/ProtectedRoute';
import PitchLines from '../components/PitchLines';
import { ArrowRightIcon, BagIcon, BallIcon, HeartIcon } from '../components/Icons';

interface Order {
  id: number;
  customerName: string;
  customerEmail: string;
  totalAmount: string;
  status: string;
}

export default function AccountPage() {
  return (
    <ProtectedRoute>
      <AccountDashboard />
    </ProtectedRoute>
  );
}

function AccountDashboard() {
  const router = useRouter();
  const { user, token, logout } = useAuthStore();
  const wishlistCount = useWishlistStore((s) => s.items.length);
  const [orders, setOrders] = useState<Order[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_URL}/api/orders/me`, {
      headers: { Authorization: `Bearer ${token}` },
      signal: controller.signal,
    })
      .then(async (res) => {
        if (res.status === 401 || res.status === 403) {
          // Token expired: sign out and send them back through the tunnel.
          logout();
          router.replace('/login');
          return;
        }
        const data = await res.json();
        if (!res.ok) throw new Error(data.error);
        setOrders(data.orders || []);
        setStatus('ready');
      })
      .catch((err) => {
        if (err?.name !== 'AbortError') setStatus('error');
      });
    return () => controller.abort();
  }, [token, logout, router]);

  const spent = orders.reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);
  const initials = (user?.name ?? '?')
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-12 md:px-10 md:pt-16">
      {/* Player card */}
      <section className="turf grain cut-corner relative overflow-hidden border border-line p-8 md:p-12">
        <PitchLines className="text-white/[0.06]" />
        <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-6">
            <div className="kit-type flex h-24 w-24 shrink-0 items-center justify-center bg-volt text-5xl text-ink md:h-28 md:w-28">
              {initials}
            </div>
            <div className="min-w-0">
              <p className="eyebrow text-volt">Squad member</p>
              <h1 className="kit-type mt-2 truncate text-5xl md:text-7xl">{user?.name}</h1>
              <p className="mt-1 truncate text-chalk/60">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={() => {
              logout();
              router.push('/login');
            }}
            className="eyebrow w-fit border border-chalk/30 px-5 py-3 text-[0.68rem] transition-colors hover:border-flare hover:text-flare"
          >
            Log out
          </button>
        </div>
      </section>

      {/* Stats */}
      <dl className="mt-4 grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-3">
        {[
          { label: 'Orders', value: status === 'ready' ? String(orders.length) : '—' },
          { label: 'Total spent', value: status === 'ready' ? formatPrice(spent) : '—' },
          { label: 'Wishlist', value: String(wishlistCount), href: '/wishlist' },
        ].map((s) => (
          <div key={s.label} className="bg-ink p-6 last:col-span-2 md:last:col-span-1">
            <dt className="eyebrow text-[0.62rem] text-steel">{s.label}</dt>
            <dd className="kit-type mt-2 flex items-center justify-between text-4xl">
              {s.value}
              {s.href && (
                <Link href={s.href} aria-label="Open wishlist" className="text-volt">
                  <HeartIcon size={22} />
                </Link>
              )}
            </dd>
          </div>
        ))}
      </dl>

      {/* Orders */}
      <section className="mt-16">
        <div className="flex items-end justify-between border-b border-line pb-6">
          <div>
            <p className="eyebrow text-volt">Match reports</p>
            <h2 className="kit-type mt-2 text-5xl md:text-6xl">Order history</h2>
          </div>
        </div>

        {status === 'loading' && (
          <div className="flex items-center gap-3 py-16 text-steel">
            <BallIcon size={24} className="animate-spin text-volt" /> Loading your orders…
          </div>
        )}

        {status === 'error' && (
          <p className="mt-8 border border-flare/50 bg-flare/10 p-4 text-sm text-flare">
            We couldn&apos;t load your orders right now. Please refresh in a moment.
          </p>
        )}

        {status === 'ready' && orders.length === 0 && (
          <div className="flex flex-col items-center py-20 text-center">
            <BagIcon size={44} className="text-chalk/30" />
            <h3 className="kit-type mt-5 text-4xl">No orders yet</h3>
            <p className="mt-2 text-steel">Your first kit is waiting in the kit room.</p>
            <Link href="/shop" className="group mt-6 flex items-center gap-2 bg-volt px-6 py-3 text-ink hover:bg-chalk">
              <span className="kit-type text-lg">Shop now</span>
              <ArrowRightIcon size={18} />
            </Link>
          </div>
        )}

        {status === 'ready' && orders.length > 0 && (
          <ul className="divide-y divide-line">
            {[...orders].reverse().map((order, i) => (
              <li
                key={order.id}
                className="flex animate-rise flex-col justify-between gap-4 py-6 sm:flex-row sm:items-center"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className="flex items-center gap-5">
                  <span className="kit-type flex h-14 w-14 items-center justify-center border border-line text-xl text-chalk/60">
                    #{String(order.id).padStart(3, '0')}
                  </span>
                  <div>
                    <p className="kit-type text-2xl">Order #{String(order.id).padStart(4, '0')}</p>
                    <p className="text-sm text-steel">{order.customerName}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-6 sm:justify-end">
                  <StatusPill status={order.status} />
                  <p className="kit-type text-3xl text-volt">{formatPrice(order.totalAmount)}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function StatusPill({ status }: { status: string }) {
  const s = status.toUpperCase();
  const style =
    s === 'PAID' || s === 'DELIVERED'
      ? 'border-turf bg-turf/20 text-volt'
      : s === 'PENDING'
        ? 'border-gold/50 bg-gold/10 text-gold'
        : 'border-line bg-ink-3 text-chalk/70';
  return (
    <span className={`eyebrow flex items-center gap-2 border px-3 py-1.5 text-[0.6rem] ${style}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {s}
    </span>
  );
}
