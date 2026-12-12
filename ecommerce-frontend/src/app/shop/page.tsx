import type { Metadata } from 'next';
import { Suspense } from 'react';
import { getProducts } from '../lib/api';
import ShopCatalog from '../components/ShopCatalog';
import PitchLines from '../components/PitchLines';

export const metadata: Metadata = {
  title: 'Shop All Kits',
  description: 'Browse every football jersey in the LOCKERROOM kit room. Search, filter and sort.',
};

export default async function ShopPage() {
  const products = await getProducts();

  return (
    <>
      <section className="turf grain relative overflow-hidden border-b border-line">
        <PitchLines className="text-white/[0.05]" />
        <div className="relative mx-auto max-w-[1440px] px-4 pt-16 pb-14 md:px-10 md:pt-24">
          <p className="eyebrow animate-rise text-volt">The Kit Room</p>
          <h1 className="kit-type mt-4 animate-rise text-[clamp(4rem,11vw,9rem)] [animation-delay:80ms]">
            Shop all <span className="outline-type">kits</span>
          </h1>
          <p className="mt-6 max-w-xl animate-rise text-lg text-chalk/70 [animation-delay:160ms]">
            {products.length > 0
              ? `${products.length} shirts in the squad. Search by club or nation, filter by price, and find your number.`
              : 'Search by club or nation, filter by price, and find your number.'}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-4 md:px-10">
        <Suspense fallback={<div className="h-96" />}>
          <ShopCatalog products={products} />
        </Suspense>
      </div>
    </>
  );
}
