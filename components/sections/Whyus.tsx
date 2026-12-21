import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Check } from "@/components/ui/Icons";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/constants/site";

const POINTS = [
  "Native Kenyan tutor — TSC registered, 10+ years experience",
  "Children & adults, beginner to advanced",
  "Flexible scheduling across timezones",
  "Real conversation practice, not phrase memorisation",
  "Translation & transcription available alongside lessons",
  "WhatsApp support between sessions",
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
        <p className="eyebrow mb-2">Why learn with Divinar</p>
        <h2 id="why-heading" className="h-section">
          Private Swahili lessons built around{" "}
          <span className="text-accent">you.</span>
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
            as="a"
            href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="lg"
          >
            Book a lesson
          </Button>
        </div>
      </div>
    </div>
  </section>
);
