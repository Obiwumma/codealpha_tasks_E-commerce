'use client';

import Link from 'next/link';
import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { API_URL } from '../lib/api';
import { formatPrice } from '../lib/format';
import { useCartStore, cartCount, cartSubtotal } from '../store/cartStore';
import { toast } from '../store/toastStore';
import { useMounted } from '../hooks/useMounted';
import ProductImage from '../components/ProductImage';
import { ArrowRightIcon, BagIcon, BallIcon, MinusIcon, PlusIcon, ShieldIcon, TrashIcon } from '../components/Icons';

export default function CartPage() {
  const mounted = useMounted();
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);
  const [checkingOut, setCheckingOut] = useState(false);
  const [error, setError] = useState('');

  if (!mounted) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <BallIcon size={36} className="animate-bounce text-volt" />
      </div>
    );
  }

  const count = cartCount(items);
  const subtotal = cartSubtotal(items);

  const handleCheckout = async () => {
    setCheckingOut(true);
    setError('');
    try {
      const res = await fetch(`${API_URL}/api/checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map((i) => ({
            id: i.id,
            size: i.size,
            quantity: i.quantity,
            // Kept for older API versions; the server re-prices from the database.
            title: i.title,
            price: i.price,
            imageUrl: i.imageUrl,
          })),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.url) throw new Error(data.error || 'Checkout is unavailable right now.');
      window.location.href = data.url;
    } catch (err) {
      const message =
        err instanceof TypeError
          ? 'Couldn’t reach the payment server. Check your connection and try again.'
          : err instanceof Error
            ? err.message
            : 'Something went wrong with checkout.';
      setError(message);
      toast({ title: 'Checkout failed', description: message, tone: 'error' });
      setCheckingOut(false);
    }
  };

  if (items.length === 0) {
    return (
      <section className="turf grain relative overflow-hidden">
        <div className="relative mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
          <BagIcon size={56} className="animate-rise text-volt" />
          <h1 className="kit-type mt-8 animate-rise text-6xl md:text-8xl">Your bag is empty</h1>
          <p className="mt-4 animate-rise text-chalk/70 [animation-delay:100ms]">
            No shirts on the team sheet yet. Head to the kit room and pick your colours.
          </p>
          <Link
            href="/shop"
            className="group mt-10 flex animate-rise items-center gap-3 bg-volt px-8 py-4 text-ink transition-colors [animation-delay:180ms] hover:bg-chalk"
          >
            <span className="kit-type text-xl">Shop the kits</span>
            <ArrowRightIcon className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-12 md:px-10 md:pt-16">
      <Suspense>
        <CanceledNotice />
      </Suspense>

      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-8">
        <div>
          <p className="eyebrow text-volt">Your bag</p>
          <h1 className="kit-type mt-3 text-6xl md:text-8xl">
            The team sheet <span className="text-chalk/30">({count})</span>
          </h1>
        </div>
        <button onClick={clearCart} className="eyebrow flex items-center gap-2 text-[0.66rem] text-steel hover:text-flare">
          <TrashIcon size={15} /> Clear bag
        </button>
      </div>

      <div className="grid gap-12 pt-8 lg:grid-cols-12">
        <ul className="divide-y divide-line lg:col-span-8">
          {items.map((item, i) => (
            <li
              key={item.key}
              className="flex animate-rise gap-4 py-6 sm:gap-6"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <Link
                href={`/product/${item.id}`}
                className="cut-corner flex h-28 w-24 shrink-0 items-center justify-center bg-ink-2 p-2 sm:h-36 sm:w-32"
              >
                <ProductImage src={item.imageUrl} alt={item.title} className="max-h-full max-w-full object-contain" />
              </Link>

              <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <Link href={`/product/${item.id}`} className="kit-type block truncate text-2xl hover:text-volt sm:text-3xl">
                      {item.title}
                    </Link>
                    <p className="mt-1 text-sm text-steel">
                      Size <span className="font-semibold text-chalk">{item.size}</span> · {formatPrice(item.price)} each
                    </p>
                  </div>
                  <p className="kit-type shrink-0 text-2xl text-volt">
                    {formatPrice(Number(item.price) * item.quantity)}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center border border-line">
                    <button
                      onClick={() => updateQuantity(item.key, item.quantity - 1)}
                      aria-label={`Decrease quantity of ${item.title}`}
                      className="flex h-10 w-10 items-center justify-center hover:bg-ink-3"
                    >
                      <MinusIcon size={14} />
                    </button>
                    <span className="kit-type w-8 text-center text-lg">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.key, item.quantity + 1)}
                      aria-label={`Increase quantity of ${item.title}`}
                      className="flex h-10 w-10 items-center justify-center hover:bg-ink-3 disabled:opacity-30"
                    >
                      <PlusIcon size={14} />
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(item.key)}
                    className="eyebrow flex items-center gap-1.5 text-[0.62rem] text-steel transition-colors hover:text-flare"
                  >
                    <TrashIcon size={14} /> Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* Summary */}
        <aside className="lg:col-span-4">
          <div className="cut-corner grain relative overflow-hidden border border-line bg-ink-2 p-6 md:p-8 lg:sticky lg:top-28">
            <h2 className="kit-type text-3xl">Order summary</h2>
            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-steel">Items</dt>
                <dd>{count}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-steel">Subtotal</dt>
                <dd>{formatPrice(subtotal)}</dd>
              </div>
            </dl>
            <div className="mt-6 flex items-end justify-between border-t border-line pt-6">
              <span className="eyebrow text-[0.7rem] text-chalk/70">Total</span>
              <span className="kit-type text-5xl text-volt">{formatPrice(subtotal)}</span>
            </div>
            <p className="mt-2 text-xs text-steel">Any taxes or fees are shown on the secure Stripe page.</p>

            {error && <p className="mt-6 border border-flare/50 bg-flare/10 p-3 text-sm text-flare">{error}</p>}

            <button
              onClick={handleCheckout}
              disabled={checkingOut}
              className="group mt-6 flex h-14 w-full items-center justify-center gap-3 bg-volt text-ink transition-colors hover:bg-chalk disabled:cursor-wait disabled:opacity-80"
            >
              {checkingOut ? (
                <>
                  <BallIcon size={20} className="animate-spin text-ink" />
                  <span className="kit-type text-xl">Heading to Stripe…</span>
                </>
              ) : (
                <>
                  <span className="kit-type text-xl">Checkout securely</span>
                  <ArrowRightIcon className="transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>
            <p className="mt-4 flex items-center justify-center gap-2 text-xs text-steel">
              <ShieldIcon size={14} /> Payments processed by Stripe
            </p>
            <Link href="/shop" className="eyebrow mt-6 block text-center text-[0.64rem] text-chalk/60 hover:text-chalk">
              ← Continue shopping
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

function CanceledNotice() {
  const params = useSearchParams();
  if (params.get('canceled') !== '1') return null;
  return (
    <p className="mb-8 border border-gold/40 bg-gold/10 p-4 text-sm text-gold">
      Checkout was cancelled. Your bag is saved, so pick up where you left off whenever you&apos;re ready.
    </p>
  );
}
