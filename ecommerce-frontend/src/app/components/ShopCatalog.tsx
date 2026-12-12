'use client';

import { useMemo, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import type { Product } from '../lib/api';
import { SORT_OPTIONS, type SortValue } from '../lib/site';
import ProductCard from './ProductCard';
import { ChevronDownIcon, CloseIcon, JerseyIcon, SearchIcon } from './Icons';

const PRICE_BANDS = [
  { value: 'all', label: 'Any price', test: () => true },
  { value: 'u50', label: 'Under $50', test: (p: number) => p < 50 },
  { value: '50-100', label: '$50 – $100', test: (p: number) => p >= 50 && p <= 100 },
  { value: '100+', label: '$100+', test: (p: number) => p > 100 },
] as const;

const isSort = (v: string | null): v is SortValue => SORT_OPTIONS.some((o) => o.value === v);

export default function ShopCatalog({ products }: { products: Product[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const [query, setQuery] = useState(() => params.get('q') ?? '');
  const rawSort = params.get('sort');
  const sort: SortValue = isSort(rawSort) ? rawSort : 'featured';
  const band = params.get('price') ?? 'all';
  const inStockOnly = params.get('stock') === '1';

  const setParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(params.toString());
    if (value === null || value === '') next.delete(key);
    else next.set(key, value);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const bandTest = PRICE_BANDS.find((b) => b.value === band)?.test ?? (() => true);

    const list = products.filter((p) => {
      const price = parseFloat(p.price);
      if (q && !`${p.title} ${p.description}`.toLowerCase().includes(q)) return false;
      if (inStockOnly && p.stockQuantity <= 0) return false;
      return bandTest(price);
    });

    const byPrice = (a: Product, b: Product) => parseFloat(a.price) - parseFloat(b.price);
    switch (sort) {
      case 'newest':
        return list.sort((a, b) => b.id - a.id);
      case 'price-asc':
        return list.sort(byPrice);
      case 'price-desc':
        return list.sort((a, b) => byPrice(b, a));
      case 'name':
        return list.sort((a, b) => a.title.localeCompare(b.title));
      default:
        return list;
    }
  }, [products, query, sort, band, inStockOnly]);

  const activeFilters = (query ? 1 : 0) + (band !== 'all' ? 1 : 0) + (inStockOnly ? 1 : 0);

  const resetAll = () => {
    setQuery('');
    router.replace(pathname, { scroll: false });
  };

  return (
    <div>
      {/* Toolbar */}
      <div className="sticky top-16 z-30 -mx-4 border-y border-line bg-ink/90 px-4 py-4 backdrop-blur-xl md:top-20 md:-mx-10 md:px-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <label className="relative block w-full lg:max-w-md">
            <span className="sr-only">Search kits</span>
            <SearchIcon size={18} className="absolute top-1/2 left-4 -translate-y-1/2 text-steel" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setParam('q', e.target.value);
              }}
              placeholder="Search clubs, nations, seasons…"
              className="field pl-11"
            />
          </label>

          <div className="flex flex-wrap items-center gap-2">
            {PRICE_BANDS.map((b) => (
              <button
                key={b.value}
                onClick={() => setParam('price', b.value === 'all' ? null : b.value)}
                className={`eyebrow border px-3.5 py-2 text-[0.66rem] transition-colors ${
                  band === b.value ? 'border-volt bg-volt text-ink' : 'border-line text-chalk/70 hover:border-chalk/50'
                }`}
              >
                {b.label}
              </button>
            ))}
            <button
              onClick={() => setParam('stock', inStockOnly ? null : '1')}
              aria-pressed={inStockOnly}
              className={`eyebrow flex items-center gap-2 border px-3.5 py-2 text-[0.66rem] transition-colors ${
                inStockOnly ? 'border-turf bg-turf/20 text-chalk' : 'border-line text-chalk/70 hover:border-chalk/50'
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${inStockOnly ? 'bg-volt' : 'bg-steel'}`} />
              In stock
            </button>

            <label className="relative ml-auto lg:ml-2">
              <span className="sr-only">Sort by</span>
              <select
                value={sort}
                onChange={(e) => setParam('sort', e.target.value === 'featured' ? null : e.target.value)}
                className="eyebrow cursor-pointer appearance-none border border-line bg-ink-2 py-2 pr-9 pl-3.5 text-[0.66rem] text-chalk focus:border-volt focus:ring-0"
                style={{ backgroundImage: 'none' }}
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    Sort: {o.label}
                  </option>
                ))}
              </select>
              <ChevronDownIcon size={14} className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2" />
            </label>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between py-6">
        <p className="text-sm text-steel">
          Showing <span className="font-semibold text-chalk">{visible.length}</span> of {products.length} kits
        </p>
        {activeFilters > 0 && (
          <button onClick={resetAll} className="eyebrow flex items-center gap-1.5 text-[0.66rem] text-volt">
            <CloseIcon size={14} /> Clear filters ({activeFilters})
          </button>
        )}
      </div>

      {visible.length > 0 ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4">
          {visible.map((p, i) => (
            <div key={p.id} className="animate-rise" style={{ animationDelay: `${Math.min(i, 12) * 45}ms` }}>
              <ProductCard product={p} priority={i < 4} />
            </div>
          ))}
        </div>
      ) : (
        <div className="cut-corner flex flex-col items-center border border-dashed border-line px-6 py-20 text-center">
          <JerseyIcon size={64} className="text-chalk/20" />
          <h3 className="kit-type mt-6 text-4xl">
            {products.length === 0 ? 'The kit room is empty' : 'No kits match'}
          </h3>
          <p className="mt-2 max-w-sm text-steel">
            {products.length === 0
              ? 'We couldn’t reach the catalogue right now. Give it a moment and refresh.'
              : 'Try a different search or loosen the filters.'}
          </p>
          {products.length > 0 && (
            <button
              onClick={resetAll}
              className="eyebrow mt-6 bg-volt px-6 py-3 text-[0.7rem] text-ink transition-colors hover:bg-chalk"
            >
              Reset filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}
