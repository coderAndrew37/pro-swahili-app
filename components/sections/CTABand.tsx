// components/sections/CTABand.tsx
import { Button } from "@/components/ui/Button";
import { WhatsApp } from "@/components/ui/Icons";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/constants/site";

interface Props {
  title: React.ReactNode;
  subtitle: string;
  ctaLabel?: string;
}

export const CTABand = ({
  title,
  subtitle,
  ctaLabel = "Book a discovery call",
}: Props) => (
  <section className="bg-accent text-white">
    <div className="container-x py-20 lg:py-24 text-center">
      <h2 className="h-section text-white max-w-2xl mx-auto">{title}</h2>
      <p className="mt-3 text-white/85 max-w-md mx-auto">{subtitle}</p>
      <div className="mt-8 flex justify-center">
        <Button
          href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
          target="_blank"
          rel="noopener noreferrer"
          size="lg"
          className="bg-white! text-accent! hover:bg-white/90!"
        >
          <WhatsApp />
          {ctaLabel}
        </Button>
      </div>
    </div>
  </section>
);
