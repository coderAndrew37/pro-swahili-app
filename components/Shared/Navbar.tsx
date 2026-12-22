"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { WhatsApp, Close } from "@/components/ui/Icons";
import { Button } from "@/components/ui/Button";
import {
  buildWhatsAppUrl,
  WHATSAPP_MESSAGES,
  PHONE_KE,
  SITE,
  TUTOR,
  CONTACT_EMAIL,
} from "@/lib/constants/site";

const NAV_LINKS = [
  { label: "How It Works", href: "/how-it-works" },
  { label: "Who We Serve", href: "/who-we-serve" },
  { label: "Pricing", href: "/pricing" },
  { label: "Try the Quiz", href: "/games" },
  { label: "Reviews", href: "/reviews" },
] as const;

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 bg-card transition-shadow duration-200 ${
          scrolled
            ? "shadow-[0_4px_16px_-8px_rgb(0_0_0_/_0.08)]"
            : "border-b border-border"
        }`}
      >
        <nav
          className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8"
          aria-label="Main navigation"
        >
          <Link
            href="/"
            className="flex items-center gap-2.5 flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
            aria-label={`${SITE.name} — go to homepage`}
          >
            <span className="w-8 h-8 rounded-lg bg-accent text-white font-sans font-extrabold text-xs flex items-center justify-center select-none">
              {TUTOR.initials}
            </span>
            <span className="font-sans font-extrabold text-ink text-base leading-none hidden sm:block">
              Divinar<span className="text-accent">Swahili</span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-8" role="list">
            {NAV_LINKS.map((link) => (
              <div key={link.href} role="listitem">
                <Link
                  href={link.href}
                  className={`text-sm font-medium transition-colors focus-visible:outline-none focus-visible:underline underline-offset-4 ${
                    pathname === link.href
                      ? "text-accent"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Button
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              size="sm"
              className="hidden sm:inline-flex"
            >
              <WhatsApp />
              Enrol now
            </Button>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={
                open ? "Close navigation menu" : "Open navigation menu"
              }
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Hamburger open={open} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={close}
              className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-sm lg:hidden"
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[min(320px,85vw)] bg-card flex flex-col lg:hidden"
              aria-label="Mobile navigation"
            >
              <div className="flex items-center justify-between px-5 h-16 border-b border-border flex-shrink-0">
                <Link
                  href="/"
                  onClick={close}
                  className="flex items-center gap-2.5"
                >
                  <span className="w-8 h-8 rounded-lg bg-accent text-white font-sans font-extrabold text-xs flex items-center justify-center">
                    {TUTOR.initials}
                  </span>
                  <span className="font-sans font-extrabold text-ink text-base">
                    Divinar<span className="text-accent">Swahili</span>
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close navigation menu"
                  className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-surface transition-colors"
                >
                  <Close />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-4 py-6">
                <ul className="flex flex-col gap-1">
                  {NAV_LINKS.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={close}
                        className={`block px-4 py-3 rounded-xl font-sans font-semibold text-base transition-colors ${
                          pathname === link.href
                            ? "bg-accent-soft text-accent"
                            : "text-ink hover:bg-surface"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="px-4 pb-8 pt-4 border-t border-border flex-shrink-0 flex flex-col gap-3">
                <Button
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  fullWidth
                  onClick={close}
                >
                  <WhatsApp />
                  Enrol on WhatsApp
                </Button>
                <Button
                  href="/how-it-works"
                  variant="secondary"
                  fullWidth
                  onClick={close}
                >
                  See how it works
                </Button>
                <p className="mt-2 text-center text-muted text-xs">
                  {PHONE_KE} · {CONTACT_EMAIL}
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

/* Tiny hamburger — inline since it's only used once */
const Hamburger = ({ open }: { open: boolean }) => (
  <span
    className="relative w-5 h-4 flex flex-col justify-between"
    aria-hidden="true"
  >
    <span
      className={`block h-0.5 bg-ink rounded-full transition-all duration-200 origin-center ${open ? "rotate-45 translate-y-[7px]" : ""}`}
    />
    <span
      className={`block h-0.5 bg-ink rounded-full transition-all duration-200 ${open ? "opacity-0" : ""}`}
    />
    <span
      className={`block h-0.5 bg-ink rounded-full transition-all duration-200 origin-center ${open ? "-rotate-45 -translate-y-[9px]" : ""}`}
    />
  </span>
);
