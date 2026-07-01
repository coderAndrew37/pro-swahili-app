// app/terms-of-service/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { CONTACT_EMAIL } from '@/constants/gameData';

export const metadata: Metadata = {
  title: 'Terms of Service | Divinar Nyangarisa — Swahili Lessons',
  description:
    'Terms of Service for Divinar Nyangarisa\'s Swahili tutoring, translation and transcription services, including pricing, scheduling, and cancellation terms.',
};

const LAST_UPDATED = 'July 1, 2026';

const SECTIONS = [
  { id: 'overview', title: '1. Overview' },
  { id: 'who-this-applies-to', title: '2. Who This Applies To' },
  { id: 'services', title: '3. Services Offered' },
  { id: 'pricing-payment', title: '4. Pricing & Payment' },
  { id: 'no-free-trial', title: '5. No Free Trial' },
  { id: 'scheduling', title: '6. Scheduling & Rescheduling' },
  { id: 'cancellations', title: '7. Cancellations' },
  { id: 'conduct', title: '8. Student Conduct' },
  { id: 'technology', title: '9. Technology Requirements' },
  { id: 'intellectual-property', title: '10. Intellectual Property' },
  { id: 'liability', title: '11. Limitation of Liability' },
  { id: 'changes', title: '12. Changes to These Terms' },
  { id: 'governing-law', title: '13. Governing Law' },
  { id: 'contact', title: '14. Contact' },
] as const;

export default function TermsOfServicePage() {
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
            TERMS OF SERVICE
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
          <div className="space-y-12">
            <p className="text-slate-600 text-lg leading-relaxed">
              These Terms of Service govern your use of this website and any
              Swahili tutoring, translation, or transcription services booked
              with Divinar Nyangarisa (&ldquo;Divinar,&rdquo; &ldquo;I,&rdquo;
              &ldquo;me,&rdquo; or &ldquo;my&rdquo;). By enquiring about or
              booking a session, you agree to these terms.
            </p>

            <div id="overview" className="scroll-mt-24">
              <h2 className="text-[#0A1628] font-extrabold text-2xl mb-4">1. Overview</h2>
              <p className="text-slate-600 leading-relaxed">
                Divinar is an individual Swahili tutor, translator and
                transcriber based in Kenya. She is not a platform or an
                agency — every lesson is taught personally by her, and every
                translation or transcription project is completed by her
                directly.
              </p>
            </div>

            <div id="who-this-applies-to" className="scroll-mt-24">
              <h2 className="text-[#0A1628] font-extrabold text-2xl mb-4">2. Who This Applies To</h2>
              <p className="text-slate-600 leading-relaxed">
                These terms apply to any adult booking lessons for themselves,
                and to any parent or guardian booking lessons on behalf of a
                child aged 6–18. A parent or guardian booking for a child
                confirms they have the authority to do so and agrees to these
                terms on the child&apos;s behalf.
              </p>
            </div>

            <div id="services" className="scroll-mt-24">
              <h2 className="text-[#0A1628] font-extrabold text-2xl mb-4">3. Services Offered</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Divinar offers:
              </p>
              <ul className="space-y-2 text-slate-600 leading-relaxed list-disc pl-5">
                <li>Live, one-on-one Swahili lessons for children (ages 6–18) and adults, conducted over Google Meet</li>
                <li>Swahili-to-English and English-to-Swahili translation services</li>
                <li>Transcription services</li>
              </ul>
              <p className="text-slate-600 leading-relaxed mt-4">
                Lessons are one-on-one only. Group classes are not currently
                offered as a standard service.
              </p>
            </div>

            <div id="pricing-payment" className="scroll-mt-24">
              <h2 className="text-[#0A1628] font-extrabold text-2xl mb-4">4. Pricing &amp; Payment</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Standard lesson rates are:
              </p>
              <ul className="space-y-2 text-slate-600 leading-relaxed list-disc pl-5">
                <li>Children (ages 6–18): $20 USD per session</li>
                <li>Adults (18+): $30 USD per session</li>
              </ul>
              <p className="text-slate-600 leading-relaxed mt-4">
                There are no subscriptions or long-term contracts — sessions
                are billed individually. Translation and transcription
                projects are priced separately; message Divinar directly to
                discuss a quote. Current payment timing and accepted payment
                methods should be confirmed directly with Divinar on WhatsApp
                before your first session, as these details are handled
                outside of this website.
              </p>
            </div>

            <div id="no-free-trial" className="scroll-mt-24">
              <h2 className="text-[#0A1628] font-extrabold text-2xl mb-4">5. No Free Trial</h2>
              <p className="text-slate-600 leading-relaxed">
                There is no free trial lesson. Every session, including the
                first, is billed at the standard rate. This ensures the first
                session is a complete, focused lesson rather than a
                promotional call.
              </p>
            </div>

            <div id="scheduling" className="scroll-mt-24">
              <h2 className="text-[#0A1628] font-extrabold text-2xl mb-4">6. Scheduling &amp; Rescheduling</h2>
              <p className="text-slate-600 leading-relaxed">
                Lesson times are agreed directly between Divinar and the
                student (or parent/guardian) over WhatsApp. Divinar teaches
                students across multiple timezones and will work with you to
                find a workable schedule, but availability is not guaranteed
                outside of confirmed bookings. To reschedule a session,
                message Divinar on WhatsApp as early as possible.
              </p>
            </div>

            <div id="cancellations" className="scroll-mt-24">
              <h2 className="text-[#0A1628] font-extrabold text-2xl mb-4">7. Cancellations</h2>
              <p className="text-slate-600 leading-relaxed">
                If you need to cancel a scheduled session, message Divinar on
                WhatsApp as far in advance as possible. Because sessions are
                one-on-one and time is reserved specifically for each student,
                late cancellations or repeated no-shows may affect future
                availability or, at Divinar&apos;s discretion, forfeit payment
                already made for that session. Specific cancellation terms for
                your booking should be confirmed directly with Divinar.
              </p>
            </div>

            <div id="conduct" className="scroll-mt-24">
              <h2 className="text-[#0A1628] font-extrabold text-2xl mb-4">8. Student Conduct</h2>
              <p className="text-slate-600 leading-relaxed">
                Students and, where applicable, parents or guardians are
                expected to treat Divinar with respect during lessons and
                communication. Divinar reserves the right to decline to
                continue lessons with any student or client where conduct is
                abusive, unsafe, or otherwise inappropriate.
              </p>
            </div>

            <div id="technology" className="scroll-mt-24">
              <h2 className="text-[#0A1628] font-extrabold text-2xl mb-4">9. Technology Requirements</h2>
              <p className="text-slate-600 leading-relaxed">
                Lessons are conducted over Google Meet and require a stable
                internet connection and a device with a camera and
                microphone. Divinar is not responsible for lesson
                interruptions caused by a student&apos;s internet connection,
                device, or software issues, though she will make reasonable
                efforts to reschedule where a technical issue prevents a
                session from taking place.
              </p>
            </div>

            <div id="intellectual-property" className="scroll-mt-24">
              <h2 className="text-[#0A1628] font-extrabold text-2xl mb-4">10. Intellectual Property</h2>
              <p className="text-slate-600 leading-relaxed">
                Any lesson materials, curriculum notes, or original content
                Divinar creates and shares as part of a lesson remain her
                property and are provided for the student&apos;s personal
                learning use only. They may not be resold, redistributed, or
                used to create a competing course or service without her
                written permission.
              </p>
            </div>

            <div id="liability" className="scroll-mt-24">
              <h2 className="text-[#0A1628] font-extrabold text-2xl mb-4">11. Limitation of Liability</h2>
              <p className="text-slate-600 leading-relaxed">
                Lessons, translation, and transcription services are provided
                on a good-faith, best-effort basis. While Divinar brings over
                a decade of teaching and translation experience to every
                session, no specific learning outcome, translation turnaround
                time, or exam result is guaranteed. To the fullest extent
                permitted by law, Divinar is not liable for indirect,
                incidental, or consequential damages arising from the use of
                her services or this website.
              </p>
            </div>

            <div id="changes" className="scroll-mt-24">
              <h2 className="text-[#0A1628] font-extrabold text-2xl mb-4">12. Changes to These Terms</h2>
              <p className="text-slate-600 leading-relaxed">
                These Terms of Service may be updated from time to time. The
                &ldquo;Last updated&rdquo; date at the top of this page
                reflects the most recent revision. Continuing to book or
                attend sessions after changes are posted means you accept the
                updated terms.
              </p>
            </div>

            <div id="governing-law" className="scroll-mt-24">
              <h2 className="text-[#0A1628] font-extrabold text-2xl mb-4">13. Governing Law</h2>
              <p className="text-slate-600 leading-relaxed">
                These terms are governed by the laws of Kenya, without regard
                to conflict-of-law principles, regardless of the country from
                which a student or client is accessing lessons.
              </p>
            </div>

            <div id="contact" className="scroll-mt-24">
              <h2 className="text-[#0A1628] font-extrabold text-2xl mb-4">14. Contact</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                For any questions about these Terms of Service, contact
                Divinar directly:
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
                href="/privacy-policy"
                className="inline-flex items-center gap-2 text-slate-500 hover:text-[#E86B1C] text-sm font-medium transition-colors"
              >
                Read the Privacy Policy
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