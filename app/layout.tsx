import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Link from 'next/link';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://plan-sequences.com';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'plan-sequences.com — Base de données des plans-séquences du cinéma',
    template: '%s | plan-sequences.com',
  },
  description:
    'La base de données cinéphile dédiée aux plans-séquences les plus marquants du cinéma mondial. Analyses, articles et blog.',
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: SITE_URL,
    siteName: 'plan-sequences.com',
  },
  alternates: { canonical: SITE_URL },
};

const navLinks = [
  { href: '/', label: 'Accueil' },
  { href: '/plans-sequences', label: 'Plans-séquences' },
  { href: '/articles', label: 'Articles' },
  { href: '/blog', label: 'Blog' },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={inter.variable}>
      <body className="font-sans bg-[#050505] text-[#f7f8f8] antialiased min-h-screen flex flex-col">
        {/* ── Header ── */}
        <header className="sticky top-0 z-50 border-b border-[rgba(255,255,255,0.06)] bg-[#050505]/80 backdrop-blur-xl">
          <nav className="max-w-[1200px] mx-auto flex items-center justify-between px-6 h-16">
            <Link href="/" className="flex items-center gap-2 group">
              <span className="w-2 h-2 rounded-full bg-[#e8c547] group-hover:scale-125 transition-transform" />
              <span className="text-[15px] font-medium tracking-tight text-[#f7f8f8]">
                plan-sequences<span className="text-[#e8c547]">.com</span>
              </span>
            </Link>
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="px-3 py-1.5 text-[13px] font-medium text-[#a0a0a0] hover:text-[#f7f8f8] rounded-md hover:bg-[rgba(255,255,255,0.04)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        {/* ── Main ── */}
        <main className="flex-1 w-full max-w-[1200px] mx-auto px-6 py-16 md:py-24">
          {children}
        </main>

        {/* ── Footer ── */}
        <footer className="border-t border-[rgba(255,255,255,0.06)]">
          <div className="max-w-[1200px] mx-auto px-6 py-10 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-[13px] text-[#666]">
              © {new Date().getFullYear()} plan-sequences.com
            </p>
            <div className="flex items-center gap-6">
              <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer"
                className="text-[13px] text-[#666] hover:text-[#e8c547] transition-colors">
                LinkedIn
              </a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
