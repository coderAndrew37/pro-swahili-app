import Image from "next/image";

interface Props {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  children?: React.ReactNode;
  image: string; // ← new: required
  imageAlt: string;
  reversed?: boolean;
  badge?: React.ReactNode;
}

export const AltSection = ({
  eyebrow,
  title,
  subtitle,
  children,
  image,
  imageAlt,
  reversed,
  badge,
}: Props) => (
  <div
    className={`grid lg:grid-cols-2 gap-10 lg:gap-14 items-center ${
      reversed ? "lg:[direction:rtl]" : ""
    }`}
  >
    <div className="relative aspect-[4/5] rounded-2xl overflow-hidden lg:[direction:ltr]">
      <Image
        src={image}
        alt={imageAlt}
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover"
      />
      {badge && (
        <div className="absolute top-5 left-5 bg-card border border-border rounded-2xl px-3 py-2 shadow-sm">
          {badge}
        </div>
      )}
    </div>

    <div className="lg:[direction:ltr]">
      <p className="eyebrow mb-2">{eyebrow}</p>
      <h2 className="h-section">{title}</h2>
      {subtitle && (
        <p className="mt-4 text-muted text-lg leading-relaxed">{subtitle}</p>
      )}
      {children}
    </div>
  </div>
);
