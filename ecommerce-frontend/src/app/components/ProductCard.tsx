import Link from 'next/link';
import type { Product } from '../lib/api';
import { formatPrice, squadNumber } from '../lib/format';
import { LOW_STOCK_THRESHOLD } from '../lib/site';
import ProductImage from './ProductImage';
import WishlistButton from './WishlistButton';
import { ArrowRightIcon } from './Icons';

export default function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const soldOut = product.stockQuantity <= 0;
  const lowStock = !soldOut && product.stockQuantity <= LOW_STOCK_THRESHOLD;

  return (
    <Link
      href={`/product/${product.id}`}
      className="group block h-full transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] hover:-translate-y-1.5"
    >
      <article className="flex h-full flex-col">
        <div className="sheen cut-corner relative aspect-[4/5] bg-[radial-gradient(ellipse_at_50%_30%,#22302a_0%,#11171a_60%,#0b0f11_100%)]">
          {/* Squad number watermark */}
          <span
            aria-hidden
            className="kit-type pointer-events-none absolute -bottom-4 -left-1 text-[9rem] text-white/[0.04] transition-colors duration-500 group-hover:text-volt/10"
          >
            {squadNumber(product.id)}
          </span>

          <div className="absolute inset-0 flex items-center justify-center p-8">
            <ProductImage
              src={product.imageUrl}
              alt={product.title}
              priority={priority}
              label={product.title}
              className="max-h-full max-w-full object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.55)] transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.06]"
            />
          </div>

          {(soldOut || lowStock) && (
            <span
              className={`eyebrow absolute top-3 left-3 z-10 px-2.5 py-1 text-[0.62rem] ${
                soldOut ? 'bg-chalk/90 text-ink' : 'bg-flare text-white'
              }`}
            >
              {soldOut ? 'Sold out' : `Only ${product.stockQuantity} left`}
            </span>
          )}

          <WishlistButton
            product={{
              id: product.id,
              title: product.title,
              price: product.price,
              imageUrl: product.imageUrl,
              stockQuantity: product.stockQuantity,
            }}
          />

          <span className="eyebrow absolute right-0 bottom-0 left-0 z-10 flex translate-y-full items-center justify-between bg-volt px-4 py-3 text-[0.7rem] text-ink transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:translate-y-0">
            View kit <ArrowRightIcon size={16} />
          </span>
        </div>

        <div className="flex items-start justify-between gap-4 pt-4">
          <div className="min-w-0">
            <h3 className="truncate text-[0.95rem] font-semibold text-chalk" title={product.title}>
              {product.title}
            </h3>
            <p className="mt-0.5 truncate text-xs text-steel">Sizes S–XXL</p>
          </div>
          <p className="kit-type shrink-0 text-lg text-volt sm:text-xl">{formatPrice(product.price)}</p>
        </div>
      </article>
    </Link>
  );
}
