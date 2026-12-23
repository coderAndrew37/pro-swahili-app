// components/sections/CTASection.tsx
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "../ui/Button";
import { ROUTES } from "@/lib/constants/routes";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/constants/site";

export const CTASection = () => (
  <section className="bg-accent text-white">
    <div className="container-x py-20 lg:py-24 text-center">
      <h2 className="h-section text-white max-w-2xl mx-auto">
        Ready to speak Swahili with a native teacher?
      </h2>
      <p className="mt-3 text-white/95 max-w-md mx-auto">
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
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </Button>
      <p className="mt-4 text-xs text-white/85">
        No long-term contract. Pay per session.{" "}
        <Link
          href={ROUTES.pricing}
          className="underline underline-offset-4 hover:text-white"
        >
          View pricing
        </Link>
      </p>
    </div>
  </section>
);
