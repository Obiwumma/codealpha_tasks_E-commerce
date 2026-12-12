'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { Product } from '../lib/api';
import { SIZES, LOW_STOCK_THRESHOLD, type Size } from '../lib/site';
import { useCartStore } from '../store/cartStore';
import { toast } from '../store/toastStore';
import { useMounted } from '../hooks/useMounted';
import WishlistButton from './WishlistButton';
import { BagIcon, CheckIcon, MinusIcon, PlusIcon } from './Icons';

export default function PurchasePanel({ product }: { product: Product }) {
  const mounted = useMounted();
  const addItem = useCartStore((s) => s.addItem);
  const inBag = useCartStore((s) =>
    s.items.filter((i) => i.id === product.id).reduce((n, i) => n + i.quantity, 0),
  );
  const [size, setSize] = useState<Size | null>(null);
  const [qty, setQty] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const stock = Math.max(0, product.stockQuantity);
  const remaining = Math.max(0, stock - (mounted ? inBag : 0));
  const soldOut = stock === 0;
  const maxQty = Math.max(1, Math.min(10, remaining));

  const handleAdd = () => {
    if (!size) {
      setSizeError(true);
      return;
    }
    const added = addItem(
      {
        id: product.id,
        title: product.title,
        price: product.price,
        imageUrl: product.imageUrl,
        size,
        maxStock: stock,
      },
      qty,
    );
    if (added === 0) {
      toast({ title: 'Stock limit reached', description: 'All available units are already in your bag.', tone: 'error' });
      return;
    }
    toast({
      title: 'Added to bag',
      description: `${product.title} · Size ${size} · ×${added}`,
      image: product.imageUrl,
    });
    setQty(1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <div className="space-y-8">
      {/* Size selector */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <span className="eyebrow text-[0.72rem] text-chalk/70">
            Select size{size && <span className="text-volt"> · {size}</span>}
          </span>
          <span className="text-xs text-steel">True to size · Athletic fit</span>
        </div>
        <div role="radiogroup" aria-label="Size" className="grid grid-cols-5 gap-2">
          {SIZES.map((s) => (
            <button
              key={s}
              role="radio"
              aria-checked={size === s}
              disabled={soldOut}
              onClick={() => {
                setSize(s);
                setSizeError(false);
              }}
              className={`kit-type h-14 border text-xl transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-30 ${
                size === s
                  ? 'border-volt bg-volt text-ink'
                  : 'border-line text-chalk hover:border-chalk'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        {sizeError && <p className="mt-2 text-sm text-flare">Pick a size to continue.</p>}
      </div>

      {/* Quantity + stock */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex items-center border border-line">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            disabled={qty <= 1 || soldOut}
            aria-label="Decrease quantity"
            className="flex h-12 w-12 items-center justify-center transition-colors hover:bg-ink-3 disabled:opacity-30"
          >
            <MinusIcon size={16} />
          </button>
          <span className="kit-type w-10 text-center text-xl" aria-live="polite">
            {qty}
          </span>
          <button
            onClick={() => setQty((q) => Math.min(maxQty, q + 1))}
            disabled={qty >= maxQty || soldOut}
            aria-label="Increase quantity"
            className="flex h-12 w-12 items-center justify-center transition-colors hover:bg-ink-3 disabled:opacity-30"
          >
            <PlusIcon size={16} />
          </button>
        </div>
        <StockMeter stock={stock} />
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button
          onClick={handleAdd}
          disabled={soldOut || (mounted && remaining === 0)}
          className="group relative flex h-14 flex-1 items-center justify-center gap-3 overflow-hidden bg-volt text-ink transition-colors hover:bg-chalk disabled:cursor-not-allowed disabled:bg-ink-3 disabled:text-steel"
        >
          {justAdded ? <CheckIcon size={20} /> : <BagIcon size={20} />}
          <span className="kit-type text-xl tracking-wide">
            {soldOut
              ? 'Sold out'
              : mounted && remaining === 0
                ? 'All stock in your bag'
                : justAdded
                  ? 'Added to bag'
                  : 'Add to bag'}
          </span>
        </button>
        <WishlistButton
          variant="block"
          product={{
            id: product.id,
            title: product.title,
            price: product.price,
            imageUrl: product.imageUrl,
            stockQuantity: product.stockQuantity,
          }}
        />
      </div>

      {mounted && inBag > 0 && (
        <p className="text-sm text-steel">
          {inBag} in your bag ·{' '}
          <Link href="/cart" className="text-chalk underline decoration-volt underline-offset-4 hover:text-volt">
            View bag
          </Link>
        </p>
      )}
    </div>
  );
}

function StockMeter({ stock }: { stock: number }) {
  const level = stock === 0 ? 0 : stock <= LOW_STOCK_THRESHOLD ? 1 : stock <= 20 ? 2 : 3;
  const label =
    stock === 0 ? 'Out of stock' : level === 1 ? `Only ${stock} left — selling fast` : 'In stock, ready to ship';
  const colour = level === 0 ? 'bg-steel' : level === 1 ? 'bg-flare' : 'bg-turf';

  return (
    <div className="flex items-center gap-3">
      <div className="flex gap-1" aria-hidden>
        {[1, 2, 3].map((n) => (
          <span key={n} className={`h-3 w-1.5 ${n <= level ? colour : 'bg-line'}`} />
        ))}
      </div>
      <span className={`text-sm ${level === 1 ? 'text-flare' : 'text-chalk/70'}`}>{label}</span>
    </div>
  );
}
