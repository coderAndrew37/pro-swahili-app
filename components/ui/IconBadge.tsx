interface Props {
  children: React.ReactNode;
  tone?: "accent" | "ink" | "subtle";
  size?: "sm" | "md" | "lg";
}

const sizes = {
  sm: "w-9 h-9 rounded-lg",
  md: "w-11 h-11 rounded-xl",
  lg: "w-14 h-14 rounded-2xl",
};
const tones = {
  accent: "bg-accent/10 text-accent",
  ink: "bg-ink/10 text-ink",
  subtle: "bg-surface text-muted border border-line",
};

export const IconBadge = ({
  children,
  tone = "accent",
  size = "md",
}: Props) => (
  <span
    className={`inline-flex items-center justify-center flex-shrink-0 ${sizes[size]} ${tones[tone]}`}
  >
    {children}
  </span>
);
