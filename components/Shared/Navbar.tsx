'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '@/constants/gameData';
import { PHONE_NUMBER } from '@/constants/contactDetails';

const phoneNumber = PHONE_NUMBER; 

const NAV_LINKS = [
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'Who We Serve', href: '/who-we-serve' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Try the Quiz', href: '/games' },
  { label: 'Reviews', href: '/reviews' },
] as const;

const WhatsAppIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const HamburgerIcon = ({ isOpen }: { isOpen: boolean }) => (
  <span className="relative w-5 h-4 flex flex-col justify-between" aria-hidden="true">
    <span
      className={`block h-0.5 bg-[#0A1628] rounded-full transition-all duration-300 origin-center ${
        isOpen ? 'rotate-45 translate-y-[7px]' : ''
      }`}
    />
    <span
      className={`block h-0.5 bg-[#0A1628] rounded-full transition-all duration-300 ${
        isOpen ? 'opacity-0 scale-x-0' : ''
      }`}
    />
    <span
      className={`block h-0.5 bg-[#0A1628] rounded-full transition-all duration-300 origin-center ${
        isOpen ? '-rotate-45 -translate-y-[9px]' : ''
      }`}
    />
  </span>
);

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);
  const prevPathnameRef = useRef(pathname);

  const close = useCallback(() => setIsOpen(false), []);

  // Close sidebar on route change - track pathname changes
  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      close();
      prevPathnameRef.current = pathname;
    }
  }, [pathname, close]);

  // Shadow on scroll
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when sidebar is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 bg-white transition-shadow duration-300 ${
          isScrolled ? 'shadow-sm' : 'border-b border-slate-100'
        }`}
      >
        <nav
          className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between gap-8"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86B1C] rounded-lg"
            aria-label="Divinar Nyangarisa Swahili — go to homepage"
          >
            <div className="w-8 h-8 rounded-lg bg-[#0A1628] flex items-center justify-center text-white font-extrabold text-xs select-none">
              DN
            </div>
            <span className="font-extrabold text-[#0A1628] text-base leading-none hidden sm:block">
              Divinar<span className="text-[#E86B1C]">Swahili</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-8" role="list">
            {NAV_LINKS.map((link) => (
              <div key={link.label} role="listitem">
                <Link
                  href={link.href}
                  className={`font-medium text-sm transition-colors focus-visible:outline-none focus-visible:underline underline-offset-4 ${
                    pathname === link.href
                      ? 'text-[#E86B1C]'
                      : 'text-slate-600 hover:text-[#0A1628]'
                  }`}
                >
                  {link.label}
                </Link>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {/* Desktop CTA */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex flex-shrink-0 items-center gap-2 bg-[#E86B1C] hover:bg-orange-600 text-white font-extrabold text-sm px-5 py-2.5 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86B1C]"
            >
              <WhatsAppIcon />
              Enrol Now
            </a>

            {/* Hamburger — mobile only */}
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86B1C]"
            >
              <HamburgerIcon isOpen={isOpen} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile sidebar */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={close}
              className="fixed inset-0 z-50 bg-[#0A1628]/50 backdrop-blur-sm lg:hidden"
              aria-hidden="true"
            />

            {/* Drawer */}
            <motion.aside
              key="sidebar"
              id="mobile-sidebar"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[min(320px,85vw)] bg-white flex flex-col lg:hidden"
              aria-label="Mobile navigation"
            >
              {/* Sidebar header */}
              <div className="flex items-center justify-between px-6 h-16 border-b border-slate-100 flex-shrink-0">
                <Link
                  href="/"
                  onClick={close}
                  className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86B1C] rounded-lg"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#0A1628] flex items-center justify-center text-white font-extrabold text-xs">
                    DN
                  </div>
                  <span className="font-extrabold text-[#0A1628] text-base">
                    Divinar<span className="text-[#E86B1C]">Swahili</span>
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close navigation menu"
                  className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86B1C]"
                >
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                    <path d="M2 2l14 14M16 2L2 16" stroke="#0A1628" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              {/* Nav links */}
              <nav className="flex-1 overflow-y-auto px-4 py-6" aria-label="Mobile links">
                <ul className="flex flex-col gap-1">
                  {NAV_LINKS.map((link, index) => (
                    <motion.li
                      key={link.label}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.06 + index * 0.05 }}
                    >
                      <Link
                        href={link.href}
                        onClick={close}
                        className={`flex items-center gap-3 px-4 py-3.5 rounded-xl font-semibold text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86B1C] ${
                          pathname === link.href
                            ? 'bg-orange-50 text-[#E86B1C]'
                            : 'text-[#0A1628] hover:bg-slate-50'
                        }`}
                      >
                        {link.label}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              {/* Sidebar footer — CTAs */}
              <div className="px-4 pb-8 pt-4 border-t border-slate-100 flex-shrink-0 flex flex-col gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                  className="flex items-center justify-center gap-2 bg-[#E86B1C] hover:bg-orange-600 text-white font-extrabold text-base px-5 py-3.5 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86B1C]"
                >
                  <WhatsAppIcon />
                  Enrol Now on WhatsApp
                </a>
                <Link
                  href="/how-it-works"
                  onClick={close}
                  className="flex items-center justify-center gap-2 border-2 border-slate-200 text-[#0A1628] font-semibold text-base px-5 py-3 rounded-xl hover:border-[#0A1628] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A1628]"
                >
                  See How It Works
                </Link>

                {/* Contact strip */}
                <div className="mt-2 text-center text-slate-400 text-xs">
                  +254 725 646 544 · divinarogari@gmail.com
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};