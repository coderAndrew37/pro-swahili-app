// components/sections/WhyUs.tsx
import Image from "next/image";
import Link from "next/link";
import { Award, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ROUTES } from "@/lib/constants/routes";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/constants/site";

const POINTS = [
  "You speak from lesson one, with someone to correct you kindly",
  "You learn words for your own life: work, family or travel",
  "You start at your level, even if that is zero",
  "Every lesson is one-on-one, so all the speaking time is yours",
  "You can message me when you get stuck between lessons",
  "You learn from a native Kenyan teacher with a Master's in Swahili",
  "You learn Kenyan culture along with the language",
];

export const WhyUs = () => (
  <section
    className="section bg-card/60 border-y border-border"
    aria-labelledby="why-heading"
  >
    <div className="container-x grid lg:grid-cols-2 gap-12 items-center">
      <div className="order-2 lg:order-1 relative aspect-[4/5] rounded-2xl overflow-hidden card">
        <Image
          src="/why-us.jpg"
          alt="Divinar preparing a one-on-one Swahili lesson for an online student"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
        <div className="absolute inset-x-4 bottom-4 rounded-xl bg-surface/95 backdrop-blur-sm border border-border px-4 py-3 flex items-center gap-3">
          <span className="w-8 h-8 rounded-full bg-accent-soft text-accent flex items-center justify-center flex-shrink-0">
            <Award className="w-4 h-4" aria-hidden="true" />
          </span>
          <div className="text-xs leading-snug">
            <p className="font-semibold text-ink">TSC Registered · 10+ Years</p>
            <p className="text-muted">MA Swahili &amp; Communication</p>
          </div>
        </div>
      </div>

      <div className="order-1 lg:order-2">
        <p className="eyebrow mb-2">Why learn Swahili with me</p>
        <h2 id="why-heading" className="h-section">
          Swahili you can use{" "}
          <span className="text-accent">in your own life.</span>
        </h2>

        <p className="mt-4 text-muted leading-relaxed">
          I teach full time online with The Language Garage in New York, and
          I&apos;m affiliated with Howard University, Washington DC, teaching
          Kiswahili and Kenyan culture on its three-month programme in Kenya.
        </p>

        <ul className="mt-6 space-y-3">
          {POINTS.map((p) => (
            <li key={p} className="flex items-start gap-3 text-ink">
              <span
                className="w-5 h-5 rounded-full bg-accent/10 text-accent flex items-center justify-center flex-shrink-0 mt-0.5"
                aria-hidden="true"
              >
                <Check className="w-3.5 h-3.5" />
              </span>
              <span className="text-[15px] leading-relaxed">{p}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button
            href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="lg"
          >
            Book a discovery call
          </Button>
          <Link
            href={ROUTES.howItWorks}
            className="text-sm font-medium text-muted hover:text-ink underline underline-offset-4 transition-colors"
          >
            See how lessons work
          </Link>
        </div>
      </div>
    </div>
  </section>
);
