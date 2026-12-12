import Link from 'next/link';
import { BallIcon } from './Icons';
import Newsletter from './Newsletter';

const COLUMNS = [
  {
    title: 'Shop',
    links: [
      { href: '/shop', label: 'All Kits' },
      { href: '/shop?sort=newest', label: 'New Season' },
      { href: '/shop?sort=price-desc', label: 'Top Shelf' },
      { href: '/shop?sort=price-asc', label: 'Matchday Deals' },
    ],
  },
  {
    title: 'Your Locker',
    links: [
      { href: '/account', label: 'My Account' },
      { href: '/account', label: 'Order History' },
      { href: '/wishlist', label: 'Wishlist' },
      { href: '/cart', label: 'Bag' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="grain relative mt-24 overflow-hidden border-t border-line bg-ink-2">
      {/* Giant watermark wordmark */}
      <p
        aria-hidden
        className="kit-type outline-type pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2 text-[22vw] whitespace-nowrap opacity-40 select-none"
      >
        LOCKERROOM
      </p>

      <div className="relative mx-auto grid max-w-[1440px] gap-12 px-4 pt-16 pb-40 md:grid-cols-12 md:px-10 md:pb-56">
        <div className="md:col-span-5">
          <Link href="/" className="flex items-center gap-2.5">
            <BallIcon size={28} className="text-volt" />
            <span className="kit-type text-3xl">
              LOCKERROOM<span className="text-volt">.</span>
            </span>
          </Link>
          <p className="mt-5 max-w-sm leading-relaxed text-steel">
            Premium football jerseys for the terraces, the five-a-side and everywhere in between. Pull on the
            colours.
          </p>
          <div className="mt-8">
            <Newsletter />
          </div>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title} className="md:col-span-2">
            <h3 className="eyebrow text-volt">{col.title}</h3>
            <ul className="mt-5 space-y-3">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-chalk/70 transition-colors hover:text-chalk">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="md:col-span-3">
          <h3 className="eyebrow text-volt">Matchday Promise</h3>
          <ul className="mt-5 space-y-3 text-chalk/70">
            <li>Secure checkout with Stripe</li>
            <li>Quality-checked before dispatch</li>
            <li>Sizes S to XXL</li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-line">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-2 px-4 py-6 text-xs text-steel sm:flex-row md:px-10">
          <p>© {new Date().getFullYear()} LOCKERROOM. All rights reserved.</p>
          <p className="eyebrow text-[0.65rem]">Made for the beautiful game</p>
        </div>
      </div>
    </footer>
  );
}
