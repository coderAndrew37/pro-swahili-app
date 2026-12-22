// components/sections/CTASection.tsx
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/constants/site";
import { Button } from "../ui/Button";
import { ArrowRight } from "../ui/Icons";

export const CTASection = () => (
  <section className="bg-accent text-white">
    <div className="container-x py-20 lg:py-24 text-center">
      <h2 className="h-section text-white max-w-2xl mx-auto">
        Ready to speak Swahili with a native teacher?
      </h2>
      <p className="mt-3 text-white/85 max-w-md mx-auto">
        Tell me who&apos;s learning and why. We&apos;ll plan your first lessons
        on a discovery call.
      </p>
      <Button
        href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
        target="_blank"
        rel="noopener noreferrer"
        size="lg"
        className="mt-8 !bg-white !text-[rgb(var(--accent))] hover:!bg-white/90"
      >
        Book a discovery call
        <ArrowRight />
      </Button>
      <p className="mt-4 text-xs text-white/70">
        No long-term contract. Pay per session.
      </p>
    </div>
  </section>
);
