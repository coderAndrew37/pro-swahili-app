// app/privacy-policy/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { CONTACT_EMAIL } from '@/constants/gameData';

export const metadata: Metadata = {
  title: 'Privacy Policy | Divinar Nyangarisa — Swahili Lessons',
  description:
    'Privacy Policy for Divinar Nyangarisa\'s Swahili tutoring, translation and transcription services — how personal information is collected, used, and protected.',
};

const LAST_UPDATED = 'July 1, 2026';

const SECTIONS = [
  { id: 'overview', title: '1. Overview' },
  { id: 'information-we-collect', title: '2. Information We Collect' },
  { id: 'how-we-use-it', title: '3. How Information Is Used' },
  { id: 'childrens-privacy', title: "4. Children's Privacy" },
  { id: 'whatsapp-communication', title: '5. WhatsApp & Direct Communication' },
  { id: 'payment-information', title: '6. Payment Information' },
  { id: 'cookies', title: '7. Cookies & Site Analytics' },
  { id: 'data-sharing', title: '8. Data Sharing & Third Parties' },
  { id: 'data-retention', title: '9. Data Retention' },
  { id: 'your-rights', title: '10. Your Rights' },
  { id: 'security', title: '11. Security' },
  { id: 'changes', title: '12. Changes to This Policy' },
  { id: 'contact', title: '13. Contact' },
] as const;

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white">
      {/* ── HEADER ───────────────────────────────────────────── */}
      <section className="bg-[#0A1628] pt-20 pb-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-5">
            <span className="w-1 h-4 bg-[#E86B1C] rounded-full" aria-hidden="true" />
            <span className="text-[#E86B1C] font-semibold text-sm tracking-widest uppercase">
              Legal
            </span>
          </div>
          <h1
            className="text-white font-extrabold leading-tight tracking-tight mb-4"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.25rem)' }}
          >
            PRIVACY POLICY
          </h1>
          <p className="text-slate-400 text-sm">Last updated: {LAST_UPDATED}</p>
        </div>
      </section>

      {/* ── BODY ─────────────────────────────────────────────── */}
      <section className="py-16 lg:py-24 px-6">
        <div className="max-w-4xl mx-auto grid lg:grid-cols-[220px_1fr] gap-12 lg:gap-16">

          {/* TOC */}
          <nav className="hidden lg:block lg:sticky lg:top-28 self-start" aria-label="Table of contents">
            <p className="text-[#0A1628] font-extrabold text-xs tracking-widest uppercase mb-4">
              On this page
            </p>
            <ul className="space-y-2.5">
              {SECTIONS.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-slate-500 hover:text-[#E86B1C] text-sm leading-snug transition-colors"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Content */}
          <div className="prose-legal space-y-12">
            <p className="text-slate-600 text-lg leading-relaxed">
              This Privacy Policy explains how Divinar Nyangarisa (&ldquo;Divinar,&rdquo;
              &ldquo;I,&rdquo; &ldquo;me,&rdquo; or &ldquo;my&rdquo;), a Kenya-based
              independent Swahili tutor, translator and transcriber, collects, uses,
              and protects personal information when you visit this website or
              enquire about lessons, translation, or transcription services.
            </p>

            <div id="overview" className="scroll-mt-24">
              <h2 className="text-[#0A1628] font-extrabold text-2xl mb-4">1. Overview</h2>
              <p className="text-slate-600 leading-relaxed">
                This is a small, personally-run tutoring practice — not a platform
                or a company with multiple staff. Divinar personally teaches every
                student and handles enquiries herself, which means personal
                information shared through this site is seen and used only by her,
                not distributed across a wider organisation.
              </p>
            </div>

            <div id="information-we-collect" className="scroll-mt-24">
              <h2 className="text-[#0A1628] font-extrabold text-2xl mb-4">2. Information We Collect</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Depending on how you interact with the site, the following
                information may be collected:
              </p>
              <ul className="space-y-2 text-slate-600 leading-relaxed list-disc pl-5">
                <li>Your name and contact details (phone number, WhatsApp number, or email address)</li>
                <li>Information you choose to share about your or your child&apos;s Swahili level, learning goals, and scheduling preferences</li>
                <li>Messages exchanged over WhatsApp or email when enquiring about or booking lessons</li>
                <li>Basic technical information collected automatically when you browse the site (see Section 7, Cookies &amp; Site Analytics)</li>
              </ul>
            </div>

            <div id="how-we-use-it" className="scroll-mt-24">
              <h2 className="text-[#0A1628] font-extrabold text-2xl mb-4">3. How Information Is Used</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Information collected is used only for purposes directly related to
                providing lessons, translation, or transcription services, including:
              </p>
              <ul className="space-y-2 text-slate-600 leading-relaxed list-disc pl-5">
                <li>Responding to enquiries and scheduling lessons</li>
                <li>Tailoring lesson content to a student&apos;s level and goals</li>
                <li>Communicating about upcoming sessions, rescheduling, or payment</li>
                <li>Improving the website and understanding how it is used</li>
              </ul>
              <p className="text-slate-600 leading-relaxed mt-4">
                Personal information is never sold, and is not used for advertising
                or marketing to third parties.
              </p>
            </div>

            <div id="childrens-privacy" className="scroll-mt-24">
              <h2 className="text-[#0A1628] font-extrabold text-2xl mb-4">4. Children&apos;s Privacy</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Lessons are offered to children aged 6–18. Enquiries and bookings
                for a child&apos;s lessons are expected to be made by a parent or
                guardian, not by the child directly. Any information about a child
                — such as their name, age, or learning goals — is provided by the
                parent or guardian and is used solely to deliver appropriate
                lessons.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Parents or guardians may contact Divinar at any time to review,
                correct, or request deletion of information provided about their
                child. See Section 10, Your Rights.
              </p>
            </div>

            <div id="whatsapp-communication" className="scroll-mt-24">
              <h2 className="text-[#0A1628] font-extrabold text-2xl mb-4">5. WhatsApp &amp; Direct Communication</h2>
              <p className="text-slate-600 leading-relaxed">
                Much of the enquiry, scheduling, and support process happens
                directly over WhatsApp or email rather than through the website
                itself. These conversations are subject to WhatsApp&apos;s and your
                email provider&apos;s own privacy practices in addition to this
                policy. Divinar retains these conversations only as needed to
                provide ongoing lessons and support, and does not forward them to
                third parties.
              </p>
            </div>

            <div id="payment-information" className="scroll-mt-24">
              <h2 className="text-[#0A1628] font-extrabold text-2xl mb-4">6. Payment Information</h2>
              <p className="text-slate-600 leading-relaxed">
                This website does not process payments directly and does not
                collect or store card numbers, bank details, or other payment
                credentials. Payment for lessons is arranged directly with Divinar
                — message her on WhatsApp to confirm current accepted payment
                methods and terms.
              </p>
            </div>

            <div id="cookies" className="scroll-mt-24">
              <h2 className="text-[#0A1628] font-extrabold text-2xl mb-4">7. Cookies &amp; Site Analytics</h2>
              <p className="text-slate-600 leading-relaxed">
                This site may use basic cookies or similar technologies to
                understand how visitors use the site and to keep it functioning
                properly (for example, remembering that you have viewed a page).
                No cookies used on this site are sold or shared with advertisers.
                You can disable cookies through your browser settings; doing so
                may affect how some parts of the site function.
              </p>
            </div>

            <div id="data-sharing" className="scroll-mt-24">
              <h2 className="text-[#0A1628] font-extrabold text-2xl mb-4">8. Data Sharing &amp; Third Parties</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Personal information is not sold or rented. It may be shared only
                in limited circumstances:
              </p>
              <ul className="space-y-2 text-slate-600 leading-relaxed list-disc pl-5">
                <li>With service providers that help run the website or hosting infrastructure, solely to keep the site operating</li>
                <li>Where required by law, regulation, or a valid legal process</li>
                <li>With your consent, for any purpose not covered by this policy</li>
              </ul>
            </div>

            <div id="data-retention" className="scroll-mt-24">
              <h2 className="text-[#0A1628] font-extrabold text-2xl mb-4">9. Data Retention</h2>
              <p className="text-slate-600 leading-relaxed">
                Information is kept only as long as it is needed to provide
                lessons, respond to an enquiry, or meet a legitimate business or
                legal need. If you stop taking lessons and ask for your
                information to be removed, Divinar will delete it except where she
                is required to retain records for legal or accounting purposes.
              </p>
            </div>

            <div id="your-rights" className="scroll-mt-24">
              <h2 className="text-[#0A1628] font-extrabold text-2xl mb-4">10. Your Rights</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                You (or, for a child student, their parent or guardian) may at any
                time ask to:
              </p>
              <ul className="space-y-2 text-slate-600 leading-relaxed list-disc pl-5">
                <li>See what personal information is held about you or your child</li>
                <li>Correct inaccurate information</li>
                <li>Request that your information be deleted</li>
                <li>Ask questions about how your information is used</li>
              </ul>
              <p className="text-slate-600 leading-relaxed mt-4">
                To make any of these requests, contact Divinar using the details in
                Section 13.
              </p>
            </div>

            <div id="security" className="scroll-mt-24">
              <h2 className="text-[#0A1628] font-extrabold text-2xl mb-4">11. Security</h2>
              <p className="text-slate-600 leading-relaxed">
                Reasonable steps are taken to protect personal information from
                unauthorised access, loss, or misuse. However, no method of
                transmission over the internet or electronic storage is completely
                secure, and information shared through WhatsApp, email, or this
                website is sent at your own risk.
              </p>
            </div>

            <div id="changes" className="scroll-mt-24">
              <h2 className="text-[#0A1628] font-extrabold text-2xl mb-4">12. Changes to This Policy</h2>
              <p className="text-slate-600 leading-relaxed">
                This Privacy Policy may be updated from time to time to reflect
                changes to how the site or services operate. The &ldquo;Last
                updated&rdquo; date at the top of this page will reflect the most
                recent revision. Continued use of the site after changes are
                posted means you accept the updated policy.
              </p>
            </div>

            <div id="contact" className="scroll-mt-24">
              <h2 className="text-[#0A1628] font-extrabold text-2xl mb-4">13. Contact</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                For any questions about this Privacy Policy or how your
                information is handled, contact Divinar directly:
              </p>
              <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-[#E86B1C] font-semibold hover:underline underline-offset-4"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <Link
                href="/terms-of-service"
                className="inline-flex items-center gap-2 text-slate-500 hover:text-[#E86B1C] text-sm font-medium transition-colors"
              >
                Read the Terms of Service
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}