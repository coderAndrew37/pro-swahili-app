import { Accordion } from '@/components/ui/Accordion';
import { FAQ_ITEMS } from '@/constants/gameData';

export const FAQ = () => {
  return (
    <section className="bg-white py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left — heading */}
          <div className="lg:sticky lg:top-32">
            <p className="text-[#004AAD] font-semibold text-sm tracking-widest uppercase mb-4">
              Common questions
            </p>
            <h2
              className="text-[#0F172A] font-extrabold leading-tight tracking-tight mb-6"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.25rem)' }}
            >
              EVERYTHING
              <br />
              <span className="text-[#004AAD]">YOU NEED</span>
              <br />
              TO KNOW.
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed">
              Still have questions? Message our team on WhatsApp — we typically
              reply within 2 minutes.
            </p>
          </div>

          {/* Right — accordion */}
          <div>
            <Accordion items={FAQ_ITEMS} />
          </div>
        </div>
      </div>
    </section>
  );
};
