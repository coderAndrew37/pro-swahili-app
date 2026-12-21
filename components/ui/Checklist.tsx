import { Check } from "./Icons";

export const Checklist = ({ items }: { items: readonly string[] }) => (
  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
    {items.map((item) => (
      <li key={item} className="flex items-center gap-3">
        <span className="w-5 h-5 rounded-full bg-accent/10 text-accent flex items-center justify-center flex-shrink-0">
          <Check />
        </span>
        <span className="text-ink font-medium text-sm">{item}</span>
      </li>
    ))}
  </ul>
);
