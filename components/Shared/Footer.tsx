import { Button } from "@/components/ui/Button";
import { WhatsApp } from "@/components/ui/Icons";
import {
  buildWhatsAppUrl,
  CONTACT_EMAIL,
  PHONE_KE,
  TUTOR,
  WHATSAPP_MESSAGES,
} from "@/lib/constants/site";
import Link from "next/link";

const QUICK_LINKS = [
  { label: "About", href: "/about" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "Try the Quiz", href: "/games" },
] as const;

const SERVICES = [
  {
    label: "Swahili Lessons for Kids (6–17)",
    href: "/swahili-lessons-for-kids",
  },
  { label: "Swahili for Expats", href: "/swahili-lessons-for-expats" },
  { label: "Diplomats & Foreign Spouses", href: "/who-we-serve" },
  {
    label: "Translation & Transcription",
    href: "/swahili-translation-services",
  },
] as const;

const LEGAL = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms-of-service" },
] as const;

export const Footer = () => {
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-14 lg:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-8 h-8 rounded-lg bg-accent text-white font-sans font-extrabold text-xs flex items-center justify-center">
                {TUTOR.initials}
              </span>
              <span className="font-sans font-extrabold text-ink text-base">
                Divinar<span className="text-accent">Swahili</span>
              </span>
            </Link>
            <p className="text-sm text-muted leading-relaxed max-w-xs">
              International online Swahili tutor for foreigners. Live one-on-one
              lessons with a native Kenyan, from beginner to advanced.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="font-sans font-bold text-sm text-ink mb-4">
              Quick links
            </p>
            <ul className="flex flex-col gap-2.5">
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted hover:text-ink transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="font-sans font-bold text-sm text-ink mb-4">
              Services
            </p>
            <ul className="flex flex-col gap-2.5 text-sm text-muted">
              {SERVICES.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="hover:text-ink transition-colors"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-sans font-bold text-sm text-ink mb-4">
              Get in touch
            </p>
            <div className="flex flex-col gap-3">
              <Button
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                size="sm"
                className="self-start"
              >
                <WhatsApp />
                Book a discovery call
              </Button>
              <div className="flex flex-col gap-1.5 text-sm text-muted">
                <a
                  href={`tel:${PHONE_KE.replace(/\s/g, "")}`}
                  className="hover:text-ink transition-colors"
                >
                  {PHONE_KE}
                </a>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="hover:text-ink transition-colors break-all"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} {TUTOR.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {LEGAL.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-xs text-muted hover:text-ink transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
