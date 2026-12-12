import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProduct, getProducts } from '@/app/lib/api';
import { formatPrice, squadNumber } from '@/app/lib/format';
import PurchasePanel from '@/app/components/PurchasePanel';
import ProductImage from '@/app/components/ProductImage';
import ProductCard from '@/app/components/ProductCard';
import Reveal from '@/app/components/Reveal';
import { ChevronDownIcon, ReturnIcon, ShieldIcon, TruckIcon } from '@/app/components/Icons';

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) return { title: 'Kit not found' };
  return {
    title: product.title,
    description: product.description,
    openGraph: { title: product.title, description: product.description, images: [product.imageUrl] },
  };
}

const DETAILS = [
  {
    title: 'Fit & fabric',
    body: 'Athletic cut designed to move with you. Lightweight, breathable knit with moisture-wicking finish, ribbed collar and taped seams. If you’re between sizes or prefer a relaxed fit, size up.',
  },
  {
    title: 'Delivery',
    body: 'Orders are packed and dispatched quickly after payment. You’ll see every order and its status in your account.',
  },
  {
    title: 'Returns & exchanges',
    body: 'Wrong size? Unworn shirts with tags attached can be exchanged. Get in touch with your order reference and we’ll sort it.',
  },
  {
    title: 'Care',
    body: 'Machine wash cold, inside out. Do not tumble dry or iron over printed names, numbers or badges.',
  },
];

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const [product, all] = await Promise.all([getProduct(id), getProducts()]);

  if (!product) notFound();

  const related = all.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="mx-auto max-w-[1440px] px-4 md:px-10">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="eyebrow flex flex-wrap items-center gap-2 py-6 text-[0.65rem] text-steel">
        <Link href="/" className="hover:text-chalk">Home</Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-chalk">Shop</Link>
        <span>/</span>
        <span className="truncate text-chalk/80">{product.title}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        {/* Gallery */}
        <div className="lg:col-span-7">
          <div className="cut-corner group relative aspect-square overflow-hidden border border-line bg-[radial-gradient(ellipse_at_50%_30%,#26352e_0%,#11171a_60%,#090c0e_100%)] lg:sticky lg:top-28">
            <span
              aria-hidden
              className="kit-type pointer-events-none absolute -right-4 -bottom-10 text-[18rem] leading-none text-white/[0.04] select-none"
            >
              {squadNumber(product.id)}
            </span>
            <div className="absolute inset-0 flex items-center justify-center p-10 md:p-16">
              <ProductImage
                src={product.imageUrl}
                alt={product.title}
                priority
                label={product.title}
                className="max-h-full max-w-full animate-rise object-contain drop-shadow-[0_40px_50px_rgba(0,0,0,0.6)] transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <span className="eyebrow absolute top-4 left-4 bg-ink/70 px-3 py-1.5 text-[0.6rem] text-chalk/70 backdrop-blur">
              No. {squadNumber(product.id)}
            </span>
          </div>
        </div>

        {/* Info */}
        <div className="lg:col-span-5 lg:pt-4">
          <p className="eyebrow animate-rise text-volt">Match shirt</p>
          <h1 className="kit-type mt-3 animate-rise text-5xl [animation-delay:60ms] md:text-7xl">{product.title}</h1>
          <p className="kit-type mt-5 animate-rise text-4xl text-volt [animation-delay:120ms]">
            {formatPrice(product.price)}
          </p>
          <p className="mt-6 max-w-lg animate-rise leading-relaxed text-chalk/70 [animation-delay:180ms]">
            {product.description}
          </p>

          <div className="mt-10 animate-rise border-t border-line pt-8 [animation-delay:240ms]">
            <PurchasePanel product={product} />
          </div>

          <ul className="mt-10 grid grid-cols-3 gap-px border border-line bg-line text-center">
            {[
              { icon: ShieldIcon, label: 'Secure checkout' },
              { icon: TruckIcon, label: 'Fast dispatch' },
              { icon: ReturnIcon, label: 'Easy exchanges' },
            ].map(({ icon: Icon, label }) => (
              <li key={label} className="flex flex-col items-center gap-2 bg-ink px-2 py-4">
                <Icon size={20} className="text-volt" />
                <span className="eyebrow text-[0.58rem] text-chalk/70">{label}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 divide-y divide-line border-y border-line">
            {DETAILS.map((d, i) => (
              <details key={d.title} className="group" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between py-5 [&::-webkit-details-marker]:hidden">
                  <span className="kit-type text-xl">{d.title}</span>
                  <ChevronDownIcon size={18} className="transition-transform duration-300 group-open:rotate-180" />
                </summary>
                <p className="pb-5 text-sm leading-relaxed text-steel">{d.body}</p>
              </details>
            ))}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="pt-32">
          <Reveal className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-volt">On the bench</p>
              <h2 className="kit-type mt-3 text-5xl md:text-7xl">You might also like</h2>
            </div>
            <Link href="/shop" className="eyebrow hidden text-[0.7rem] text-chalk/70 hover:text-volt sm:block">
              Shop all →
            </Link>
          </Reveal>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
            {related.map((p, i) => (
              <Reveal key={p.id} delay={i * 90}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
