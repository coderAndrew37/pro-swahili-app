import { Star } from "@/components/ui/Icons";

export const StarRating = ({
  n,
  size = 14,
  showEmpty = true,
  className = "",
}: {
  n: number;
  size?: number;
  showEmpty?: boolean;
  className?: string;
}) => {
  const total = showEmpty ? 5 : n;
  return (
    <div
      className={`flex gap-0.5 text-star ${className}`}
      aria-label={`Rated ${n} out of 5 stars`}
    >
      {Array.from({ length: total }).map((_, i) => (
        <Star key={i} filled={i < n} width={size} height={size} />
      ))}
    </div>
  );
};
