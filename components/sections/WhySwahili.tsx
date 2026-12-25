// components/sections/WhySwahili.tsx
const REASONS = [
  {
    title: "Connect with local people",
    body: "Greet, ask and chat in the language you hear around you in Kenya.",
  },
  {
    title: "Get around business and daily life",
    body: "Handle the market, transport and work conversations with more ease.",
  },
  {
    title: "Understand Kenyan heritage",
    body: "The language opens up the manners, stories and culture behind it.",
  },
] as const;

export const WhySwahili = () => (
  <section className="section" aria-labelledby="why-swahili-heading">
    <div className="container-x">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <p className="eyebrow mb-2">Why Swahili?</p>
        <h2 id="why-swahili-heading" className="h-section">
          Why should foreigners{" "}
          <span className="text-accent">learn Swahili?</span>
        </h2>
        <p className="mt-3 text-muted">
          Swahili is Kenya&apos;s national language. Knowing it helps you speak
          with people directly and feel more at home.
        </p>
      </div>
      <div className="grid sm:grid-cols-3 gap-4">
        {REASONS.map((r) => (
          <article key={r.title} className="card p-6">
            <h3 className="h-card mb-2">{r.title}</h3>
            <p className="text-muted text-sm leading-relaxed">{r.body}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);
