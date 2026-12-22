// components/ui/Section.tsx
export const Section = ({
  children,
  id,
  className = "",
  tone = "surface",
}: {
  children: React.ReactNode;
  id?: string;
  className?: string;
  tone?: "surface" | "card" | "ink" | "accent";
}) => {
  const bg = {
    surface: "bg-surface",
    card: "bg-card",
    ink: "bg-ink text-surface",
    accent: "bg-accent text-white",
  }[tone];
  return (
    <section id={id} className={`section ${bg} ${className}`}>
      <div className="container-x">{children}</div>
    </section>
  );
};

// components/ui/SectionHeading.tsx
export const SectionHeading = ({
  eyebrow,
  title,
  subtitle,
  center = false,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  center?: boolean;
}) => (
  <div
    className={`mb-10 ${center ? "text-center max-w-xl mx-auto" : "max-w-xl"}`}
  >
    {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
    <h2 className="h-section">{title}</h2>
    {subtitle && <p className="mt-3 text-muted leading-relaxed">{subtitle}</p>}
  </div>
);
