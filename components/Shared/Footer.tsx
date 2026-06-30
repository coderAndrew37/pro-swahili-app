import Link from 'next/link';
import { CONTACT_EMAIL, PHONE_KE, buildWhatsAppUrl, WHATSAPP_MESSAGES } from '@/constants/gameData';

const QUICK_LINKS = [
  { label: 'About Me', href: '/about' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'Who We Serve', href: '/who-we-serve' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Try the Quiz', href: '/games' },
  { label: 'Reviews', href: '/reviews' },

] as const;

const LEGAL_LINKS = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Use', href: '/terms' },
] as const;

const WhatsAppIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export const Footer = () => {
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <footer className="bg-[#0A1628] text-slate-400">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-14">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 mb-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86B1C] rounded-lg"
            >
              <div className="w-9 h-9 rounded-lg bg-[#E86B1C] flex items-center justify-center text-white font-extrabold text-sm select-none">
                DN
              </div>
              <span className="font-extrabold text-white text-base leading-none">
                Divinar<span className="text-[#E86B1C]">Swahili</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs">
              Live 1-on-1 Swahili lessons with a native Kenyan tutor.
              For children, adults, diplomats, and diaspora families —
              beginner to advanced.
            </p>
          </div>

          {/* Quick links /////*/}
          <div>
            <p className="text-white font-bold text-sm uppercase tracking-widest mb-5">
              Quick Links
            </p>
            <ul className="flex flex-col gap-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-white transition-colors focus-visible:outline-none focus-visible:underline underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-white font-bold text-sm uppercase tracking-widest mb-5">
              Services
            </p>
            <ul className="flex flex-col gap-3 text-sm">
              <li>Children&apos;s Lessons (Ages 6–18)</li>
              <li>Adult Lessons</li>
              <li>Diplomat & Spouse Lessons</li>
              <li>Swahili Translation</li>
              <li>Swahili Transcription</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-white font-bold text-sm uppercase tracking-widest mb-5">
              Get in Touch
            </p>
            <div className="flex flex-col gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#E86B1C] hover:bg-orange-600 text-white font-bold text-sm px-4 py-2.5 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86B1C] self-start"
              >
                <WhatsAppIcon />
                Enrol on WhatsApp
              </a>

              <div className="flex flex-col gap-2 text-sm">
                <a
                  href={`tel:${PHONE_KE.replace(/\s/g, '')}`}
                  className="hover:text-white transition-colors"
                >
                  {PHONE_KE}
                </a>
                <a href="tel:+12054177673" className="hover:text-white transition-colors">
                  +1 (205) 417-7673
                </a>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs">
            © {new Date().getFullYear()} Divinar Nyangarisa. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {LEGAL_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-xs hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};