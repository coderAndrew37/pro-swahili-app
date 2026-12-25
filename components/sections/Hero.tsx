// components/sections/Hero.tsx
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  Check,
  MessageCircle,
  Video,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ROUTES } from "@/lib/constants/routes";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/constants/site";

const BENEFITS = [
  {
    icon: Video,
    label: "Live on Google Meet, wherever you are",
  },
  {
    icon: CalendarClock,
    label: "Evening and weekend times",
  },
  {
    icon: Check,
    label: "Lessons planned around your goals",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp support between lessons",
  },
] as const;

export const Hero = () => (
  <section className="section pt-12 lg:pt-16 pb-12 lg:pb-16 bg-surface">
    <div className="container-x grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-center">
      <div>
        <span className="inline-flex items-center gap-2 rounded-full bg-card border border-border px-3 py-1.5 text-xs font-sans font-semibold text-ink mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          Native Kenyan teacher · TSC registered · Master&apos;s in Swahili
        </span>

        <h1 className="h-display">
          International Online Swahili{" "}
          <span className="text-accent">Tutor for Foreigners</span>
        </h1>

        <p className="mt-4 text-muted text-lg leading-relaxed max-w-lg">
          I&apos;m Divinar Nyangarisa, a native Kenyan Kiswahili teacher. I help
          foreigners speak Swahili with confidence in live, one-on-one online
          lessons, whether you&apos;re living in, working in or visiting Kenya.
        </p>

        <div className="mt-6 card p-6 max-w-md">
          <p className="text-xs font-sans font-bold uppercase tracking-wider text-muted">
            50-minute one-on-one lessons
          </p>
          <p className="mt-1 font-sans font-extrabold text-3xl text-ink">
            From $30{" "}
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
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
            <span>Under 18: $30 · Adults: $40</span>
            <Link
              href={ROUTES.pricing}
              className="font-medium text-ink underline underline-offset-4 hover:text-accent transition-colors"
            >
              See pricing
            </Link>
          </div>
        </div>
      </div>

      <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
        <Image
          src="/home-hero.jpg"
          alt="Divinar Nyangarisa, international online Swahili tutor for foreigners"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 45vw"
          className="object-cover"
        />
      </div>
    </div>

    {/* Horizontal trust bar */}
    <div className="container-x mt-10 pt-8 border-t border-border">
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {BENEFITS.map(({ icon: Icon, label }) => (
          <li
            key={label}
            className="flex items-center gap-3 rounded-xl bg-card border border-border px-4 py-3 text-sm text-ink"
          >
            <span className="w-7 h-7 rounded-full bg-accent-soft text-accent flex items-center justify-center flex-shrink-0">
              <Icon className="w-4 h-4" aria-hidden="true" />
            </span>
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
