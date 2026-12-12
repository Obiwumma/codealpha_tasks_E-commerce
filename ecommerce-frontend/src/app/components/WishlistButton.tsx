'use client';

import { useWishlistStore, type WishlistItem } from '../store/wishlistStore';
import { toast } from '../store/toastStore';
import { useMounted } from '../hooks/useMounted';
import { HeartIcon } from './Icons';

interface Props {
  product: WishlistItem;
  variant?: 'floating' | 'block';
}

export default function WishlistButton({ product, variant = 'floating' }: Props) {
  const mounted = useMounted();
  const saved = useWishlistStore((s) => s.items.some((i) => i.id === product.id)) && mounted;
  const toggle = useWishlistStore((s) => s.toggle);

  const onClick = (e: React.MouseEvent) => {
    // Cards are links; keep the heart from navigating.
    e.preventDefault();
    e.stopPropagation();
    const added = toggle(product);
    toast({
      title: added ? 'Saved to wishlist' : 'Removed from wishlist',
      description: product.title,
      tone: 'info',
    });
  };

  if (variant === 'block') {
    return (
      <button
        onClick={onClick}
        aria-pressed={saved}
        className={`flex h-14 w-14 shrink-0 items-center justify-center border transition-colors ${
          saved ? 'border-flare bg-flare/10 text-flare' : 'border-line text-chalk hover:border-chalk'
        }`}
        aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
      >
        <HeartIcon filled={saved} size={22} />
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      aria-pressed={saved}
      aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
      className={`absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full backdrop-blur transition-all duration-300 hover:scale-110 ${
        saved ? 'bg-flare text-white' : 'bg-ink/60 text-chalk hover:bg-ink'
      }`}
    >
      <HeartIcon filled={saved} size={18} />
    </button>
  );
}
