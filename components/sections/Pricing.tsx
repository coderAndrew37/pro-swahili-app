import { Button } from "@/components/ui/Button";
import { Check } from "@/components/ui/Icons";
import { PLANS } from "@/lib/constants/pricing";
import {
  buildWhatsAppUrl,
  WHATSAPP_MESSAGES,
  CONTACT_EMAIL,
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

      <div className="grid sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
        {PLANS.map((p) => (
          <article
            key={p.id}
            className={`card p-7 ${p.isFeatured ? "border-accent" : ""}`}
          >
            <div className="flex items-baseline justify-between">
              <h3 className="h-card">{p.name}</h3>
              <span className="text-muted text-sm">{p.ageRange}</span>
            </div>

            <p className="mt-4 mb-6">
              <span className="text-3xl font-extrabold">{p.price}</span>
              <span className="text-muted text-sm ml-2">USD {p.unit}</span>
            </p>

            <ul className="space-y-2.5 mb-7">
              {p.features.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-2.5 text-sm text-muted"
                >
                  <span
                    className="w-4 h-4 rounded-full bg-accent/10 text-accent flex items-center justify-center flex-shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    <Check />
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <Button
              as="a"
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              variant={p.isFeatured ? "primary" : "secondary"}
              size="lg"
              fullWidth
            >
              Enrol now
            </Button>
          </article>
        ))}
      </div>

      <p className="text-center text-muted text-sm mt-8">
        Questions?{" "}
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
