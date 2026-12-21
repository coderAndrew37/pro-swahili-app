const FEATURES = [
  {
    title: "Live 1-on-1 Swahili lessons",
    desc: "Real-time sessions over Google Meet — just you and Divinar.",
  },
  {
    title: "All levels welcome",
    desc: "Beginner, intermediate, or advanced — your plan adapts to where you are now.",
  },
  {
    title: "Flexible scheduling",
    desc: "Evenings and weekends available for Kenya and international timezones.",
  },
  {
    title: "WhatsApp support",
    desc: "Quick questions, vocabulary practice, scheduling — one message away.",
  },
  {
    title: "Translation & transcription",
    desc: "Documents, audio, or video translated between English and Swahili.",
  },
  {
    title: "Real conversation practice",
    desc: "Spoken Swahili focused on how the language is actually used.",
  },
] as const;

export const Classroom = () => (
  <section
    id="classroom"
    className="section"
    aria-labelledby="classroom-heading"
  >
    <div className="container-x">
      <div className="text-center max-w-xl mx-auto mb-10">
        <p className="eyebrow mb-2">What a lesson looks like</p>
        <h2 id="classroom-heading" className="h-section">
          Online Swahili classes with{" "}
          <span className="text-accent">your full attention.</span>
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {FEATURES.map((f) => (
          <article key={f.title} className="card p-6">
            <h3 className="h-card mb-2">{f.title}</h3>
            <p className="text-muted text-sm leading-relaxed">{f.desc}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);
