import { TESTIMONIALS } from "@/constants/gameData";

export const Testimonials = () => (
  <section className="section" aria-labelledby="testimonials-heading">
    <div className="container-x">
      <div className="text-center max-w-xl mx-auto mb-10">
        <p className="eyebrow mb-2">Student stories</p>
        <h2 id="testimonials-heading" className="h-section">
          Real students. <span className="text-accent">Real progress.</span>
        </h2>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {TESTIMONIALS.slice(0, 3).map((t) => (
          <article key={t.id} className="card p-6 flex flex-col">
            <div
              className="text-accent text-sm mb-3"
              aria-label={`Rated ${t.rating} out of 5`}
            >
              {"★".repeat(t.rating)}
            </div>
            <blockquote className="text-ink leading-relaxed text-sm mb-5 flex-1">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <footer className="flex items-center gap-3 pt-4 border-t border-line">
              <span
                className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold"
                style={{ backgroundColor: t.avatarColor }}
                aria-hidden="true"
              >
                {t.avatarInitials}
              </span>
              <div>
                <p className="text-ink font-semibold text-sm">{t.name}</p>
                <p className="text-muted text-xs">{t.location}</p>
              </div>
            </footer>
          </article>
        ))}
      </div>
    </div>
  </section>
);
