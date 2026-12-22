"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Close, WhatsApp } from "@/components/ui/Icons";
import { buildWhatsAppUrl, TUTOR } from "@/lib/constants/site";

const AUTO_OPEN_MS = 20_000; // give the visitor time to read first
const SNOOZE_MS = 7 * 24 * 60 * 60 * 1000;
const STORAGE_KEY = "lesson-chat-seen";
const HIDDEN_ON = ["/swahili-translation-services"];

const LEARNERS = [
  {
    id: "me",
    label: "Me",
    price: "$30 per one-on-one lesson",
    message:
      "Habari Divinar, I'd like to book a discovery call about Swahili lessons for myself.",
  },
  {
    id: "child",
    label: "My child",
    price: "$20 per one-on-one lesson, ages 6–18",
    message:
      "Habari Divinar, I'd like to book a discovery call about Swahili lessons for my child.",
  },
  {
    id: "group",
    label: "A group",
    price: "Ask me for group rates",
    message:
      "Habari Divinar, I'd like to book a discovery call about group Swahili lessons.",
  },
] as const;

const seenRecently = () => {
  try {
    return Date.now() - Number(localStorage.getItem(STORAGE_KEY)) < SNOOZE_MS;
  } catch {
    return false;
  }
};

const markSeen = () => {
  try {
    localStorage.setItem(STORAGE_KEY, String(Date.now()));
  } catch {
    // storage can be blocked; the modal still works
  }
};

const Bubble = ({ children }: { children: React.ReactNode }) => (
  <motion.p
    initial={{ opacity: 0, y: 6 }}
    animate={{ opacity: 1, y: 0 }}
    className="w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-card border border-border px-3.5 py-2.5 text-sm text-ink leading-relaxed"
  >
    {children}
  </motion.p>
);

export const StickyCTA = () => {
  const pathname = usePathname();
  const launcherRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [learner, setLearner] = useState<(typeof LEARNERS)[number] | null>(
    null,
  );
  const [text, setText] = useState("");
  const hidden = HIDDEN_ON.includes(pathname);

  const close = useCallback(() => {
    markSeen();
    setOpen(false);
    launcherRef.current?.focus();
  }, []);

  // Opens by itself once, on desktop only. It never covers the page or steals focus.
  useEffect(() => {
    if (hidden || seenRecently()) return;
    if (!window.matchMedia("(min-width: 640px)").matches) return;
    const timer = setTimeout(() => {
      markSeen();
      setOpen(true);
    }, AUTO_OPEN_MS);
    return () => clearTimeout(timer);
  }, [hidden]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  if (hidden) return null;

  const message =
    learner?.message ??
    "Habari Divinar, I have a question about Swahili lessons.";

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    window.open(buildWhatsAppUrl(text.trim()), "_blank", "noopener,noreferrer");
    setText("");
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            id="lesson-chat"
            role="dialog"
            aria-labelledby="lesson-chat-title"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            style={{ transformOrigin: "bottom right" }}
            className="fixed bottom-24 right-4 left-4 sm:left-auto sm:right-5 sm:w-[360px] z-50 flex flex-col max-h-[min(34rem,calc(100dvh-7rem))] overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_16px_48px_-12px_rgb(0_0_0_/_0.3)]"
          >
            <header className="flex items-center gap-3 bg-accent text-white px-4 py-3.5">
              <span className="w-10 h-10 rounded-full bg-white/20 font-sans font-extrabold text-sm flex items-center justify-center flex-shrink-0">
                {TUTOR.initials}
              </span>
              <div className="min-w-0 flex-1">
                <p
                  id="lesson-chat-title"
                  className="font-sans font-semibold text-sm"
                >
                  {TUTOR.shortName}
                </p>
                <p className="text-xs text-white/85">Replies on WhatsApp</p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close chat"
                className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Close width={13} height={13} />
              </button>
            </header>

            <div
              className="flex-1 overflow-y-auto p-4 space-y-2.5"
              aria-live="polite"
            >
              <Bubble>
                Habari! I&apos;m {TUTOR.shortName}, a native Kenyan Swahili
                teacher.
              </Bubble>
              <Bubble>Who would like to learn?</Bubble>

              <div className="flex flex-wrap justify-end gap-2 pt-1">
                {LEARNERS.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => setLearner(l)}
                    aria-pressed={learner?.id === l.id}
                    className="rounded-full border border-accent px-4 py-2 text-sm font-sans font-semibold text-accent bg-card aria-pressed:bg-accent aria-pressed:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {l.label}
                  </button>
                ))}
              </div>

              {learner && (
                <div key={learner.id} className="space-y-2.5">
                  <Bubble>
                    {learner.price}. Lessons are live on Google Meet.
                  </Bubble>
                  <Bubble>Shall we set up a discovery call?</Bubble>
                  <Button
                    href={buildWhatsAppUrl(message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="md"
                    fullWidth
                  >
                    <WhatsApp />
                    Book a discovery call
                  </Button>
                </div>
              )}
            </div>

            <form
              onSubmit={send}
              className="flex items-center gap-2 border-t border-border bg-card p-3"
            >
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Or type your question…"
                aria-label="Your message, sent through WhatsApp"
                className="min-w-0 flex-1 rounded-full bg-surface border border-border px-4 h-11 text-base sm:text-sm text-ink placeholder:text-muted focus:outline-none focus:border-accent"
              />
              <button
                type="submit"
                disabled={!text.trim()}
                aria-label="Send on WhatsApp"
                className="w-11 h-11 rounded-full bg-accent text-white flex items-center justify-center flex-shrink-0 disabled:opacity-40"
              >
                <ArrowRight />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        ref={launcherRef}
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-expanded={open}
        aria-controls="lesson-chat"
        aria-label={open ? "Close chat" : "Chat about Swahili lessons"}
        className={`group fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full bg-accent text-white flex items-center justify-center shadow-[0_8px_24px_-6px_rgb(0_0_0_/_0.35)] hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${
          open
            ? ""
            : "animate-shake hover:animate-none motion-reduce:animate-none"
        }`}
      >
        {open ? (
          <Close width={18} height={18} />
        ) : (
          <>
            <WhatsApp width={26} height={26} />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full border border-border bg-card px-3.5 py-2 font-sans text-sm font-semibold text-ink shadow-md opacity-0 translate-x-1 transition group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0"
            >
              Chat about Swahili lessons
            </span>
          </>
        )}
      </button>
    </>
  );
};
