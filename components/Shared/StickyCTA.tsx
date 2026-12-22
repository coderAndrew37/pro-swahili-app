"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { WhatsApp, Close } from "@/components/ui/Icons";
import {
  buildWhatsAppUrl,
  WHATSAPP_MESSAGES,
  TUTOR,
} from "@/lib/constants/site";

const SCROLL_THRESHOLD = 400;

export const StickyCTA = () => {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SCROLL_THRESHOLD);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (dismissed) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="sticky-cta"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ type: "spring", stiffness: 320, damping: 30 }}
          className="fixed bottom-5 right-5 z-40 max-w-[260px]"
          role="complementary"
          aria-label="Book a Swahili lesson"
        >
          <div className="card shadow-[0_12px_32px_-12px_rgb(0_0_0_/_0.15)] p-4 flex flex-col gap-3 relative">
            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label="Dismiss"
              className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full text-muted hover:text-ink hover:bg-surface flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Close width={12} height={12} />
            </button>

            <div className="flex items-center gap-3 pr-6">
              <div className="relative flex-shrink-0">
                <div className="w-10 h-10 rounded-full bg-accent text-white font-sans font-extrabold text-sm flex items-center justify-center select-none">
                  {TUTOR.initials}
                </div>
                <span
                  className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-green-500 border-2 border-card"
                  aria-hidden="true"
                />
              </div>
              <div className="min-w-0">
                <p className="text-ink font-sans font-semibold text-sm leading-tight">
                  {TUTOR.shortName} is available now
                </p>
                <p className="text-muted text-xs mt-0.5">
                  Message her on WhatsApp
                </p>
              </div>
            </div>

            <Button
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              size="sm"
              fullWidth
            >
              <WhatsApp />
              Enrol now
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
