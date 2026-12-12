import Link from 'next/link';
import { getProducts } from './lib/api';
import ProductCard from './components/ProductCard';
import ProductImage from './components/ProductImage';
import PitchLines from './components/PitchLines';
import Reveal from './components/Reveal';
import Ticker from './components/Ticker';
import { ArrowRightIcon, BallIcon, ReturnIcon, ShieldIcon, StarIcon, TruckIcon } from './components/Icons';

const HERO_IMAGE = 'https://i.pinimg.com/736x/14/76/aa/1476aab690cfbe44b056b8f27850be00.jpg';
const EDITORIAL_IMAGE = 'https://i.pinimg.com/736x/fb/77/b8/fb77b8e004022ba816c40c8d2e37005d.jpg';

const COLLECTIONS = [
  {
    href: '/shop?sort=newest',
    kicker: 'Collection 01',
    title: 'New Season',
    copy: 'Fresh off the training ground. The latest drops first.',
    accent: 'from-turf/50',
  },
  {
    href: '/shop?sort=price-desc',
    kicker: 'Collection 02',
    title: 'Top Shelf',
    copy: 'Our most premium shirts: match-grade fabrics and details.',
    accent: 'from-gold/30',
  },
  {
    href: '/shop?sort=price-asc',
    kicker: 'Collection 03',
    title: 'Matchday Deals',
    copy: 'Look the part for less. Great kits, friendly prices.',
    accent: 'from-flare/30',
  },
];

const PERKS = [
  { icon: ShieldIcon, title: 'Secure checkout', copy: 'Payments handled end-to-end by Stripe.' },
  { icon: StarIcon, title: 'Quality checked', copy: 'Every shirt inspected before it ships.' },
  { icon: TruckIcon, title: 'Fast dispatch', copy: 'Packed and on its way quickly.' },
  { icon: ReturnIcon, title: 'Easy returns', copy: 'Wrong size? We’ll help you swap it.' },
];

export default async function HomePage() {
  const products = await getProducts();
  const featured = products.slice(0, 8);

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="turf grain relative isolate overflow-hidden">
        <PitchLines className="text-white/[0.06]" />

        {/* Floodlights */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
          <div className="absolute -top-40 -left-40 h-[140%] w-64 origin-top animate-sweep bg-linear-to-b from-white/25 via-white/5 to-transparent blur-2xl" />
          <div
            className="absolute -top-40 -right-20 h-[140%] w-64 origin-top animate-sweep bg-linear-to-b from-volt/20 via-volt/5 to-transparent blur-2xl"
            style={{ animationDelay: '-4.5s', animationDirection: 'reverse' }}
          />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-ink to-transparent" />
        </div>

        <div className="relative mx-auto grid min-h-[calc(100svh-7.5rem)] max-w-[1440px] items-center gap-10 px-4 pt-12 pb-28 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow animate-rise flex items-center gap-3 text-volt">
              <span className="h-px w-10 bg-volt" /> Season 26/27 · The Kit Room
            </p>
            <h1 className="kit-type mt-6 text-[clamp(4.2rem,13vw,11.5rem)]">
              <span className="block animate-rise [animation-delay:80ms]">Wear</span>
              <span className="block animate-rise [animation-delay:160ms]">
                the <span className="outline-type italic">badge</span>
                <span className="text-volt">.</span>
              </span>
            </h1>
            <p className="mt-8 max-w-lg animate-rise text-lg leading-relaxed text-chalk/75 [animation-delay:260ms]">
              Premium football jerseys for the terraces, the cage and everywhere in between. Home, away, third
              and retro. Pick your size, pull on the colours.
            </p>
            <div className="mt-10 flex animate-rise flex-wrap gap-3 [animation-delay:340ms]">
              <Link
                href="/shop"
                className="group flex items-center gap-3 bg-volt px-8 py-4 text-ink transition-colors hover:bg-chalk"
              >
                <span className="kit-type text-xl">Shop the kits</span>
                <ArrowRightIcon size={20} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/shop?sort=newest"
                className="kit-type border border-chalk/30 px-8 py-4 text-xl transition-colors hover:border-chalk hover:bg-chalk/5"
              >
                New season
              </Link>
            </div>
          </div>

          <div className="relative hidden lg:col-span-5 lg:block">
            <span
              aria-hidden
              className="kit-type absolute -top-10 right-0 text-[22rem] leading-none text-white/[0.05] select-none"
            >
              10
            </span>
            <div className="relative mx-auto aspect-[4/5] max-w-md animate-rise [animation-delay:200ms]">
              <div className="cut-corner absolute inset-0 rotate-3 border border-volt/40" />
              <div className="cut-corner relative h-full overflow-hidden bg-[radial-gradient(ellipse_at_50%_25%,#2a3a32,#0e1416_70%)]">
                <ProductImage
                  src={HERO_IMAGE}
                  alt="Featured premium football jersey"
                  priority
                  label="Featured kit"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-linear-to-t from-ink/95 to-transparent p-6 pt-24">
                  <div>
                    <p className="eyebrow text-[0.65rem] text-volt">Featured</p>
                    <p className="kit-type mt-1 text-3xl">Matchday Home</p>
                  </div>
                  <Link
                    href="/shop"
                    aria-label="Shop featured kits"
                    className="flex h-12 w-12 items-center justify-center bg-volt text-ink transition-transform hover:rotate-[-45deg]"
                  >
                    <ArrowRightIcon />
                  </Link>
                </div>
              </div>
              <BallIcon size={72} className="absolute -bottom-8 -left-10 animate-float text-chalk drop-shadow-2xl" />
            </div>
          </div>
        </div>

        {/* Scoreboard strip */}
        <div className="absolute inset-x-0 bottom-0 border-t border-line bg-ink/70 backdrop-blur-md">
          <dl className="mx-auto grid max-w-[1440px] grid-cols-2 divide-line px-4 md:grid-cols-4 md:divide-x md:px-10">
            {[
              { k: 'Kits in the squad', v: products.length > 0 ? String(products.length).padStart(2, '0') : '—' },
              { k: 'Sizes', v: 'S–XXL' },
              { k: 'Checkout', v: 'Stripe' },
              { k: 'Kick-off', v: '24/7' },
            ].map((s, i) => (
              <div key={s.k} className={`py-4 md:px-6 ${i > 1 ? 'hidden md:block' : ''}`}>
                <dt className="eyebrow text-[0.6rem] text-steel">{s.k}</dt>
                <dd className="kit-type mt-1 text-3xl text-chalk">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Ticker tone="dark" />

      {/* ================= FEATURED ================= */}
      <section className="mx-auto max-w-[1440px] px-4 pt-24 md:px-10">
        <Reveal className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-volt">The Starting XI</p>
            <h2 className="kit-type mt-3 text-6xl md:text-8xl">Featured kits</h2>
          </div>
          <Link
            href="/shop"
            className="eyebrow group flex items-center gap-2 text-[0.72rem] text-chalk/80 hover:text-volt"
          >
            View all {products.length > 0 && `(${products.length})`}
            <ArrowRightIcon size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        {featured.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4">
            {featured.map((product, i) => (
              <Reveal key={product.id} delay={(i % 4) * 90}>
                <ProductCard product={product} priority={i < 2} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="cut-corner border border-dashed border-line py-16 text-center text-steel">
            The kit room is warming up. Our catalogue couldn&apos;t be reached; please refresh in a moment.
          </div>
        )}
      </section>

      {/* ================= COLLECTIONS ================= */}
      <section className="mx-auto max-w-[1440px] px-4 pt-32 md:px-10">
        <Reveal>
          <p className="eyebrow text-volt">Pick your formation</p>
          <h2 className="kit-type mt-3 text-6xl md:text-8xl">Collections</h2>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {COLLECTIONS.map((c, i) => (
            <Reveal key={c.title} delay={i * 120}>
              <Link
                href={c.href}
                className={`group cut-corner grain relative flex h-80 flex-col justify-between overflow-hidden border border-line bg-linear-to-br ${c.accent} to-ink-2 p-8 transition-colors hover:border-volt/60`}
              >
                <PitchLines className="text-white/[0.05] transition-transform duration-1000 group-hover:scale-110" />
                <span className="eyebrow relative text-[0.65rem] text-chalk/60">{c.kicker}</span>
                <div className="relative">
                  <h3 className="kit-type text-5xl transition-colors group-hover:text-volt">{c.title}</h3>
                  <p className="mt-3 max-w-xs text-chalk/70">{c.copy}</p>
                  <span className="eyebrow mt-6 inline-flex items-center gap-2 text-[0.68rem] text-volt">
                    Explore
                    <ArrowRightIcon size={15} className="transition-transform group-hover:translate-x-1.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= EDITORIAL BANNER ================= */}
      <section className="mx-auto max-w-[1440px] px-4 pt-32 md:px-10">
        <Reveal>
          <div className="cut-corner relative grid overflow-hidden border border-line bg-ink-2 lg:grid-cols-2">
            <div className="relative min-h-80 lg:min-h-[32rem]">
              <ProductImage
                src={EDITORIAL_IMAGE}
                alt="Inside the locker room before kick-off"
                label="Locker room"
                className="absolute inset-0 h-full w-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-linear-to-r from-transparent to-ink-2/90 max-lg:bg-linear-to-t" />
            </div>
            <div className="relative flex flex-col justify-center p-8 md:p-14">
              <p className="eyebrow text-volt">Pre-match ritual</p>
              <h2 className="kit-type mt-4 text-6xl md:text-7xl">
                Home or away.
                <br />
                <span className="outline-type">Always in colour.</span>
              </h2>
              <p className="mt-6 max-w-md leading-relaxed text-chalk/70">
                Whether you&apos;re in the stands, on the five-a-side cage or watching from the sofa, your shirt is
                your badge of loyalty. Find yours and wear it with pride.
              </p>
              <Link
                href="/shop"
                className="group mt-10 inline-flex w-fit items-center gap-3 border-b-2 border-volt pb-2 text-chalk"
              >
                <span className="kit-type text-2xl">Enter the kit room</span>
                <ArrowRightIcon className="transition-transform group-hover:translate-x-1.5" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ================= PERKS ================= */}
      <section className="mx-auto max-w-[1440px] px-4 pt-24 md:px-10">
        <div className="grid grid-cols-2 gap-px overflow-hidden border border-line bg-line lg:grid-cols-4">
          {PERKS.map(({ icon: Icon, title, copy }, i) => (
            <Reveal key={title} delay={i * 80} className="bg-ink p-6 md:p-8">
              <Icon size={28} className="text-volt" />
              <h3 className="kit-type mt-5 text-2xl">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-steel">{copy}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
