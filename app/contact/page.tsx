import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { IconBadge } from "@/components/ui/IconBadge";
import { WhatsApp, Phone } from "@/components/ui/Icons";
import {
  buildWhatsAppUrl,
  WHATSAPP_MESSAGES,
  CONTACT_EMAIL,
  PHONE_KE,
  PHONE_US,
  SITE,
} from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Contact Divinar Nyangarisa — Swahili Tutor",
  description:
    "Get in touch with Divinar Nyangarisa for Swahili lessons. Book your first session, ask a question, or enquire about translation and transcription.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Divinar — Swahili Tutor",
    description:
      "Book your first lesson, ask a question, or enquire about translation.",
    url: "/contact",
  },
};

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${SITE.url}/contact`,
  name: "Contact Divinar Nyangarisa",
  url: `${SITE.url}/contact`,
  mainEntity: {
    "@type": "Person",
    "@id": `${SITE.url}/#tutor`,
    name: "Divinar Nyangarisa",
    email: CONTACT_EMAIL,
    telephone: PHONE_KE,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: CONTACT_EMAIL,
        telephone: PHONE_KE,
        availableLanguage: ["English", "Swahili"],
      },
    ],
  },
};

const CONTACT_ITEMS = [
  {
    icon: <Phone />,
    label: "Phone",
    value: PHONE_KE,
    href: `tel:${PHONE_KE.replace(/\s/g, "")}`,
    note: PHONE_US,
  },
  {
    icon: <WhatsApp />,
    label: "WhatsApp",
    value: "Message Divinar directly",
    href: buildWhatsAppUrl(WHATSAPP_MESSAGES.general),
    note: "Fastest reply — usually within minutes",
  },
  {
    icon: <Phone />,
    label: "Email",
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    note: "Replies within a few hours",
  },
] as const;

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />

      {/* HERO */}
      <section className="bg-card border-b border-border">
        <div className="container-x py-16 lg:py-20 text-center">
          <p className="eyebrow mb-3">Get in touch</p>
          <h1 className="h-display max-w-2xl mx-auto">
            Let&apos;s start{" "}
            <span className="text-accent">speaking Swahili.</span>
          </h1>
          <p className="mt-5 text-muted text-lg max-w-xl mx-auto">
            Questions about lessons, pricing, or scheduling? Reach out — Divinar
            replies personally.
          </p>
        </div>
      </section>

      {/* MAIN */}
      <Section>
        <div className="grid lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-14">
          {/* Form */}
          <div className="card p-7 lg:p-9">
            <h2 className="font-sans font-extrabold text-xl text-ink mb-5">
              Send a message
            </h2>
            <ContactForm />
          </div>

          {/* Contact info */}
          <div className="flex flex-col gap-5">
            <div className="card p-7">
              <h3 className="font-sans font-extrabold text-lg text-ink mb-5">
                Direct contact
              </h3>
              <ul className="flex flex-col gap-5">
                {CONTACT_ITEMS.map((c) => (
                  <li key={c.label} className="flex items-start gap-4">
                    <IconBadge size="md">{c.icon}</IconBadge>
                    <div className="min-w-0">
                      <p className="font-sans font-semibold text-sm text-ink">
                        {c.label}
                      </p>
                      <a
                        href={c.href}
                        target={
                          c.href.startsWith("http") ? "_blank" : undefined
                        }
                        rel={
                          c.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="text-muted hover:text-accent transition-colors text-sm break-all"
                      >
                        {c.value}
                      </a>
                      {c.note && (
                        <p className="text-muted/70 text-xs mt-1">{c.note}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-7">
              <p className="font-sans font-semibold text-ink text-sm mb-1">
                Location
              </p>
              <p className="text-muted text-sm">
                Nairobi, Kenya · Online worldwide
              </p>
              <p className="text-muted text-xs mt-3">
                Lessons are 1-on-1 over Google Meet. Divinar teaches students
                across Africa, Europe, and North America.
              </p>
            </div>

            <div className="bg-ink text-surface rounded-2xl p-7">
              <p className="font-sans font-extrabold text-lg mb-1">
                Prefer WhatsApp?
              </p>
              <p className="text-surface/70 text-sm mb-5">
                Typically replies within a few minutes.
              </p>
              <Button
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                size="md"
                className="bg-white text-ink hover:bg-white/90"
              >
                <WhatsApp />
                Chat on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
