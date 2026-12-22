// components/sections/Classroom.tsx
const FEATURES = [
  {
    title: "One-on-one or group",
    desc: "Have my full attention, or learn and practise with others on a live Google Meet call.",
  },
  {
    title: "We start at your level",
    desc: "First word or fifth year, the lesson picks up where you are.",
  },
  {
    title: "You speak, I guide",
    desc: "You practise everyday conversation and I correct your pronunciation as you go.",
  },
  {
    title: "Culture comes with it",
    desc: "Learn what to say, and when and why Kenyans say it.",
  },
  {
    title: "Replay it later",
    desc: "I record each session so you can go back over it.",
  },
  {
    title: "Help between lessons",
    desc: "Stuck on a word? Send me a WhatsApp message.",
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
          <span className="text-accent">real conversation.</span>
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
