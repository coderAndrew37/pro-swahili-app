import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';
import { WHATSAPP_PHONE, buildWhatsAppUrl, WHATSAPP_MESSAGES } from '@/constants/gameData';

export const metadata: Metadata = {
  metadataBase: new URL('https://swahiliplatform.com'),
  title: {
    default: 'Swahili Platform — Native Kenyan Coaches',
    template: '%s — Swahili Platform',
  },
  description: 'Learn Swahili with native Kenyan coaches via live Google Meet sessions, interactive vocabulary games, and a personalised curriculum.',
};

const NAV_LINKS = [
  { label: 'How it Works', href: '#roadmap' },
  { label: 'Games', href: '/games?level=2' },
  { label: 'Classroom', href: '#classroom' },
  { label: 'Reviews', href: '#reviews' },
] as const;

const FOOTER_LINKS = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Use', href: '/terms' },
  { label: 'Contact', href: `mailto:coach@swahiliplatform.com` },
] as const;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <html lang="en">
      <body className="antialiased text-[#0F172A] bg-white">

        {/* Navigation */}
        <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-100">
          <nav
            className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between gap-8"
            aria-label="Main navigation"
          >
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2.5 flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004AAD] rounded-lg"
              aria-label="Swahili Platform — go to homepage"
            >
              <div className="w-8 h-8 rounded-lg bg-[#004AAD] flex items-center justify-center text-white font-extrabold text-sm select-none">
                SW
              </div>
              <span className="font-extrabold text-[#0F172A] text-lg leading-none hidden sm:block">
                Swahili<span className="text-[#004AAD]">Platform</span>
              </span>
            </Link>

            {/* Desktop nav links */}
            <div className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-slate-600 hover:text-[#004AAD] font-medium text-sm transition-colors focus-visible:outline-none focus-visible:underline underline-offset-4"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* CTA */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 inline-flex items-center gap-2 bg-[#FF9F00] hover:bg-amber-500 text-[#0F172A] font-extrabold text-sm px-5 py-2.5 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <span className="hidden sm:inline">Book Free Trial</span>
              <span className="sm:hidden">Free Trial</span>
            </a>
          </nav>
        </header>

        {/* Page content */}
        {children}

        {/* Footer */}
        <footer className="bg-[#0F172A] text-slate-400">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
            <div className="grid lg:grid-cols-3 gap-10 lg:gap-16 mb-12">
              {/* Brand */}
              <div>
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-[#004AAD] flex items-center justify-center text-white font-extrabold text-sm">
                    SW
                  </div>
                  <span className="font-extrabold text-white text-lg">
                    Swahili<span className="text-[#FF9F00]">Platform</span>
                  </span>
                </div>
                <p className="text-sm leading-relaxed max-w-xs">
                  Live 1-on-1 coaching from native Kenyan instructors. From
                  beginner to conversational in months.
                </p>
              </div>

              {/* Links */}
              <div>
                <p className="text-white font-semibold text-sm uppercase tracking-widest mb-4">
                  Platform
                </p>
                <ul className="flex flex-col gap-2.5">
                  {NAV_LINKS.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact */}
              <div>
                <p className="text-white font-semibold text-sm uppercase tracking-widest mb-4">
                  Get in touch
                </p>
                <div className="flex flex-col gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-[#25D366] hover:text-green-400 transition-colors font-medium focus-visible:outline-none focus-visible:underline"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    WhatsApp us now
                  </a>
                  <a
                    href="mailto:coach@swahiliplatform.com"
                    className="text-sm hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
                  >
                    coach@swahiliplatform.com
                  </a>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs">
                © {new Date().getFullYear()} Swahili Platform. All rights reserved.
              </p>
              <div className="flex items-center gap-6">
                {FOOTER_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-xs hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
