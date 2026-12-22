import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "@/components/ui/Icons";

const QUICK_LINKS = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/who-we-serve", label: "Who we serve" },
  { href: "/contact", label: "Contact" },
] as const;

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-x max-w-xl text-center py-10">
        <p className="eyebrow mb-3">404</p>

        <h1 className="h-display">
          Page not <span className="text-accent">found.</span>
        </h1>

        <p className="mt-5 text-muted text-lg leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back on track.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Button href="/" size="lg" rightIcon={<ArrowRight />}>
            Back to homepage
          </Button>
          <Button href="/games" variant="secondary" size="lg">
            Try the free quiz
          </Button>
        </div>

        <nav
          aria-label="Site quick links"
          className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted"
        >
          {QUICK_LINKS.map((l, i) => (
            <span key={l.href} className="inline-flex items-center gap-6">
              <Link
                href={l.href}
                className="hover:text-accent transition-colors"
              >
                {l.label}
              </Link>
              {i < QUICK_LINKS.length - 1 && (
                <span className="text-border" aria-hidden="true">
                  ·
                </span>
              )}
            </span>
          ))}
        </nav>
      </div>
    </section>
  );
}
