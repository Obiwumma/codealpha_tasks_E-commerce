import type { Metadata, Viewport } from 'next';
import { Barlow, Barlow_Condensed } from 'next/font/google';
import './globals.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Ticker from './components/Ticker';
import Toaster from './components/Toaster';

const barlow = Barlow({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-barlow',
  display: 'swap',
});

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  style: ['normal', 'italic'],
  variable: '--font-barlow-condensed',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'LOCKERROOM. | Premium Football Jerseys',
    template: '%s | LOCKERROOM.',
  },
  description:
    'Premium football jerseys: home, away, third and retro kits. Pick your size, save favourites and check out securely with Stripe.',
  openGraph: {
    title: 'LOCKERROOM. | Premium Football Jerseys',
    description: 'Pull on the colours. Premium football jerseys, delivered.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#07090b',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${barlow.variable} ${barlowCondensed.variable}`}>
      <body className="min-h-screen overflow-x-hidden bg-ink font-sans text-chalk antialiased">
        <a
          href="#main"
          className="eyebrow sr-only z-100 bg-volt px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Skip to content
        </a>
        <Ticker />
        <Navbar />
        <main id="main" className="min-h-[70vh]">
          {children}
        </main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
