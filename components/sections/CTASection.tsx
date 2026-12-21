import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/constants/site";
import { Button } from "../ui/Button";
import { ArrowRight } from "../ui/Icons";

// components/sections/CTASection.tsx
export const CTASection = () => (
  <section className="bg-accent text-white">
    <div className="container-x py-20 lg:py-24 text-center">
      <h2 className="h-section text-white max-w-2xl mx-auto">
        Ready to learn Swahili with a native speaker?
      </h2>
      <p className="mt-3 text-white/85 max-w-md mx-auto">
        Book your first 1-on-1 lesson with Divinar today.
      </p>
      <Button
        href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
        target="_blank"
        rel="noopener noreferrer"
        size="lg"
        className="mt-8 !bg-white !text-[rgb(var(--accent))] hover:!bg-white/90"
      >
        Book a free trial
        <ArrowRight />
      </Button>
      <p className="mt-4 text-xs text-white/70">
        Earnings depend on your goals — no long-term contract required.
      </p>
    </div>
  </section>
);
