// components/sections/Hero.tsx
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Check } from "@/components/ui/Icons";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/constants/site";

const BENEFITS = [
  "Live on Google Meet, wherever you are",
  "Evening and weekend times",
  "Lessons planned around your goals",
  "WhatsApp support between lessons",
];

export const Hero = () => (
  <section className="section pt-16 lg:pt-24 pb-16 lg:pb-24 bg-surface">
    <div className="container-x grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center">
      <div>
        {/* 1. Pill badge */}
        <span className="inline-flex items-center gap-2 rounded-full bg-card border border-border px-3 py-1.5 text-xs font-sans font-semibold text-ink mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          Native Kenyan teacher · TSC registered
        </span>

        {/* 2. Huge headline */}
        <h1 className="h-display">
          Online Swahili Tutor for{" "}
          <span className="text-accent">Kids and Adults</span>
        </h1>

        {/* 3. Subtitle */}
        <p className="mt-5 text-muted text-lg leading-relaxed max-w-lg">
          I&apos;m Divinar, and I teach Swahili live from Nairobi, one-on-one or
          in a group. Start with your first &ldquo;jambo&rdquo; or build up to
          real conversation, at your own pace.
        </p>

        {/* 4. White inner card with CTA — Vello's signature move */}
        <div className="mt-8 card p-6 sm:p-7 max-w-md">
          <p className="text-xs font-sans font-bold uppercase tracking-wider text-muted">
            One-on-one Swahili lessons
          </p>
          <p className="mt-1 font-sans font-extrabold text-3xl text-ink">
            From $20{" "}
            <span className="text-base font-body font-normal text-muted">
              / session
            </span>
          </p>
          <Button
            href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
            fullWidth
            className="mt-4"
          >
            Book a discovery call
            <ArrowRight />
          </Button>
          <p className="mt-3 text-center text-xs text-muted">
            Children $20 · Adults $30 · Ask about groups
          </p>
        </div>

        {/* 5. Checklist */}
        <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 max-w-lg">
          {BENEFITS.map((b) => (
            <li key={b} className="flex items-center gap-2.5 text-sm text-ink">
              <span className="w-5 h-5 rounded-full bg-accent-soft text-accent flex items-center justify-center flex-shrink-0">
                <Check />
              </span>
              {b}
            </li>
          ))}
        </ul>
      </div>

      {/* 6. Right photo — no border, rounded 24px */}
      <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
        <Image
          src="/coach-poster.jpg"
          alt="Divinar Nyangarisa, online Swahili tutor from Kenya"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 45vw"
          className="object-cover"
        />
      </div>
    </div>
  </section>
);
