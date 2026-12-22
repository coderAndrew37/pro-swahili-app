import type { ReactNode } from "react";

export type LegalBlock =
  | { kind: "p"; text: string }
  | { kind: "ul"; items: readonly string[] }
  | { kind: "p+ul+p"; before: string; items: readonly string[]; after: string };

export interface LegalSection {
  id: string;
  number: number;
  title: string;
  content: readonly LegalBlock[];
}

const Para = ({ children }: { children: ReactNode }) => (
  <p className="text-muted leading-relaxed">{children}</p>
);

const Bullets = ({ items }: { items: readonly string[] }) => (
  <ul className="list-disc pl-5 space-y-2 text-muted leading-relaxed">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

export const LegalProse = ({ section }: { section: LegalSection }) => (
  <section id={section.id} className="scroll-mt-24">
    <h2 className="font-sans font-extrabold text-xl text-ink mb-4">
      {section.number}. {section.title}
    </h2>
    <div className="space-y-4">
      {section.content.map((block, i) => {
        if (block.kind === "p") return <Para key={i}>{block.text}</Para>;
        if (block.kind === "ul") return <Bullets key={i} items={block.items} />;
        return (
          <div key={i} className="space-y-4">
            <Para>{block.before}</Para>
            <Bullets items={block.items} />
            <Para>{block.after}</Para>
          </div>
        );
      })}
    </div>
  </section>
);
