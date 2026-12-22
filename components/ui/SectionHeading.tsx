// components/ui/SectionHeading.tsx  — no 'use client', no motion
interface Props {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export const SectionHeading = ({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className = "",
}: Props) => (
  <div
    className={`${align === "center" ? "mx-auto text-center max-w-2xl" : "max-w-2xl"} ${className}`}
  >
    {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
    <h2 className="h-section">{title}</h2>
    {subtitle && (
      <p className="mt-4 text-muted text-lg leading-relaxed">{subtitle}</p>
    )}
  </div>
);
