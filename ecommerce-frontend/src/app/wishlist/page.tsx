'use client';

import Link from 'next/link';
import { useWishlistStore } from '../store/wishlistStore';
import { useMounted } from '../hooks/useMounted';
import ProductCard from '../components/ProductCard';
import { ArrowRightIcon, BallIcon, HeartIcon } from '../components/Icons';

export default function WishlistPage() {
  const mounted = useMounted();
  const items = useWishlistStore((s) => s.items);

  if (!mounted) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <BallIcon size={36} className="animate-bounce text-volt" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-12 md:px-10 md:pt-16">
      <div className="border-b border-line pb-8">
        <p className="eyebrow text-volt">Your wishlist</p>
        <h1 className="kit-type mt-3 text-6xl md:text-8xl">
          Transfer targets <span className="text-chalk/30">({items.length})</span>
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center py-24 text-center">
          <HeartIcon size={52} className="text-flare" />
          <h2 className="kit-type mt-6 text-5xl">No targets yet</h2>
          <p className="mt-3 max-w-sm text-steel">
            Tap the heart on any kit to shortlist it here. Your wishlist is saved on this device.
          </p>
          <Link
            href="/shop"
            className="group mt-8 flex items-center gap-3 bg-volt px-8 py-4 text-ink transition-colors hover:bg-chalk"
          >
            <span className="kit-type text-xl">Browse kits</span>
            <ArrowRightIcon className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 pt-10 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4">
          {items.map((item, i) => (
            <div key={item.id} className="animate-rise" style={{ animationDelay: `${i * 50}ms` }}>
              <ProductCard product={{ ...item, description: '' }} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
