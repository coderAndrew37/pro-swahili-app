// components/sections/WhyUs.tsx
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Check } from "@/components/ui/Icons";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/constants/site";

const POINTS = [
  "You speak from lesson one, with someone to correct you kindly",
  "You learn words for your own life: work, family or travel",
  "You start at your level, even if that is zero",
  "You choose one-on-one or group lessons, in your timezone",
  "You can message me when you get stuck between lessons",
  "You learn from a native Kenyan teacher: TSC registered, 10+ years",
];

export const WhyUs = () => (
  <section className="section" aria-labelledby="why-heading">
    <div className="container-x grid lg:grid-cols-2 gap-12 items-center">
      <div className="order-2 lg:order-1 relative aspect-[4/5] rounded-2xl overflow-hidden card">
        <Image
          src="/coach-poster.jpg"
          alt="Divinar preparing a 1-on-1 Swahili lesson for an online student"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

      <div className="order-1 lg:order-2">
        <p className="eyebrow mb-2">What you get</p>
        <h2 id="why-heading" className="h-section">
          Swahili you can use{" "}
          <span className="text-accent">in your own life.</span>
        </h2>

        <ul className="mt-6 space-y-3">
          {POINTS.map((p) => (
            <li key={p} className="flex items-start gap-3 text-ink">
              <span
                className="w-5 h-5 rounded-full bg-accent/10 text-accent flex items-center justify-center flex-shrink-0 mt-0.5"
                aria-hidden="true"
              >
                <Check />
              </span>
              <span className="text-sm leading-relaxed">{p}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <Button
            href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="lg"
          >
            Book a discovery call
          </Button>
        </div>
      </div>
    </div>
  </section>
);
