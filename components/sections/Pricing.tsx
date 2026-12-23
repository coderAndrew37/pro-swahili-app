// components/sections/Pricing.tsx
import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PLANS } from "@/lib/constants/pricing";
import { ROUTES } from "@/lib/constants/routes";
import {
  buildWhatsAppUrl,
  CONTACT_EMAIL,
  WHATSAPP_MESSAGES,
} from "@/lib/constants/site";

export const Pricing = () => (
  <section id="pricing" className="section" aria-labelledby="pricing-heading">
    <div className="container-x">
      <div className="text-center max-w-xl mx-auto mb-10">
        <p className="eyebrow mb-2">Pricing</p>
        <h2 id="pricing-heading" className="h-section">
          Swahili lesson prices —{" "}
          <span className="text-accent">clear and honest.</span>
        </h2>
        <p className="mt-3 text-muted">
          Pay per session. No subscriptions, no hidden fees.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-5 max-w-3xl mx-auto items-stretch">
        {PLANS.map((p) => (
          <article
            key={p.id}
            className={`card p-7 flex flex-col ${
              p.isFeatured ? "border-accent ring-1 ring-accent/20" : ""
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="h-card">{p.name}</h3>
                <p className="text-muted text-sm mt-0.5">{p.ageRange}</p>
              </div>
              {p.isFeatured ? (
                <span className="rounded-full bg-accent-soft text-accent px-2.5 py-1 text-xs font-semibold whitespace-nowrap">
                  Most popular
                </span>
              ) : null}
            </div>

            <p className="mt-5 mb-6">
              <span className="text-3xl font-extrabold text-ink">
                {p.price}
              </span>
              <span className="text-muted text-sm ml-2">USD {p.unit}</span>
            </p>

            <ul className="space-y-2.5 mb-7 flex-1">
              {p.features.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-2.5 text-sm text-ink/90"
                >
                  <span
                    className="w-4 h-4 rounded-full bg-accent/10 text-accent flex items-center justify-center flex-shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    <Check className="w-3 h-3" />
                  </span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <Button
              href={buildWhatsAppUrl(
                `${WHATSAPP_MESSAGES.general} (${p.name} — ${p.price} ${p.unit})`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              variant={p.isFeatured ? "primary" : "secondary"}
              size="lg"
              fullWidth
              className="mt-auto"
            >
              Enrol in {p.name}
            </Button>
          </article>
        ))}
      </div>

      <p className="text-center text-muted text-sm mt-8">
        Looking for{" "}
        <Link
          href={ROUTES.group}
          className="text-ink font-medium underline underline-offset-4 hover:text-accent transition-colors"
        >
          group classes
        </Link>{" "}
        or have questions?{" "}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="text-accent font-medium hover:underline"
        >
          {CONTACT_EMAIL}
        </a>
      </p>
    </div>
  </section>
);
