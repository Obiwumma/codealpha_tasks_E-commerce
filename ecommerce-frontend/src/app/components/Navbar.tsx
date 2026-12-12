'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useCartStore, cartCount } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import { useWishlistStore } from '../store/wishlistStore';
import { useMounted } from '../hooks/useMounted';
import { BagIcon, BallIcon, CloseIcon, HeartIcon, MenuIcon, SearchIcon, UserIcon } from './Icons';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Shop All' },
  { href: '/shop?sort=newest', label: 'New Season' },
  { href: '/wishlist', label: 'Wishlist' },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const mounted = useMounted();
  const items = useCartStore((s) => s.items);
  const wishCount = useWishlistStore((s) => s.items.length);
  const { user, logout } = useAuthStore();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const totalItems = mounted ? cartCount(items) : 0;
  const wishlist = mounted ? wishCount : 0;
  const signedIn = mounted && !!user;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock page scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleLogout = () => {
    logout();
    setOpen(false);
    router.push('/login');
  };

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname === href.split('?')[0]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? 'border-b border-line bg-ink/85 backdrop-blur-xl' : 'border-b border-transparent bg-ink'
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 md:h-20 md:px-10">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setOpen(true)}
              className="-ml-2 p-2 text-chalk lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
            >
              <MenuIcon size={24} />
            </button>
            <Link href="/" onClick={() => setOpen(false)} className="group flex items-center gap-2.5">
              <BallIcon
                size={26}
                className="text-volt transition-transform duration-700 group-hover:rotate-[360deg]"
              />
              <span className="kit-type text-2xl tracking-wide md:text-[1.75rem]">
                LOCKERROOM<span className="text-volt">.</span>
              </span>
            </Link>
          </div>

          <ul className="hidden items-center gap-8 lg:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`eyebrow relative py-2 text-[0.75rem] transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:bg-volt after:transition-all after:duration-300 hover:text-chalk ${
                    isActive(l.href) ? 'text-chalk after:w-full' : 'text-chalk/60 after:w-0 hover:after:w-full'
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1 sm:gap-2">
            <Link href="/shop" aria-label="Search kits" className="p-2 text-chalk/80 transition-colors hover:text-volt">
              <SearchIcon size={21} />
            </Link>
            <Link
              href="/wishlist"
              aria-label={`Wishlist, ${wishlist} items`}
              className="relative hidden p-2 text-chalk/80 transition-colors hover:text-volt sm:block"
            >
              <HeartIcon size={21} />
              {wishlist > 0 && (
                <span className="absolute top-0.5 right-0.5 h-2 w-2 rounded-full bg-flare" />
              )}
            </Link>
            <Link
              href={signedIn ? '/account' : '/login'}
              aria-label={signedIn ? 'My account' : 'Sign in'}
              className="hidden items-center gap-2 p-2 text-chalk/80 transition-colors hover:text-volt sm:flex"
            >
              <UserIcon size={21} />
              {signedIn && (
                <span className="eyebrow hidden max-w-28 truncate text-[0.7rem] xl:block">{user!.name}</span>
              )}
            </Link>
            <Link
              href="/cart"
              aria-label={`Bag, ${totalItems} items`}
              className="group ml-1 flex items-center gap-2 bg-chalk py-2 pr-3 pl-3 text-ink transition-colors hover:bg-volt"
            >
              <BagIcon size={19} />
              <span key={totalItems} className="kit-type inline-block min-w-[1ch] animate-bump text-lg leading-none">
                {totalItems}
              </span>
            </Link>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-60 lg:hidden ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
        aria-hidden={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <aside
          className={`turf grain absolute inset-y-0 left-0 flex w-[85%] max-w-sm flex-col border-r border-line transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${
            open ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex h-16 items-center justify-between border-b border-line px-5">
            <span className="kit-type text-2xl">
              MENU<span className="text-volt">.</span>
            </span>
            <button onClick={() => setOpen(false)} aria-label="Close menu" className="p-2">
              <CloseIcon size={22} />
            </button>
          </div>
          <ul className="flex-1 space-y-1 p-5">
            {[...LINKS, { href: signedIn ? '/account' : '/login', label: signedIn ? 'My Account' : 'Sign In' }].map(
              (l, i) => (
                <li
                  key={l.href}
                  style={{ transitionDelay: open ? `${120 + i * 60}ms` : '0ms' }}
                  className={`transition-all duration-500 ${open ? 'translate-x-0 opacity-100' : '-translate-x-6 opacity-0'}`}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="kit-type flex items-baseline gap-4 py-3 text-5xl text-chalk transition-colors hover:text-volt"
                  >
                    <span className="eyebrow text-[0.65rem] text-volt">0{i + 1}</span>
                    {l.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
          {signedIn && (
            <div className="border-t border-line p-5">
              <p className="text-sm text-steel">
                Signed in as <span className="font-semibold text-chalk">{user!.email}</span>
              </p>
              <button onClick={handleLogout} className="eyebrow mt-3 text-[0.7rem] text-flare">
                Log out
              </button>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}
