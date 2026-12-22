// app/games/page.tsx
import type { Metadata } from "next";
import { Suspense } from "react";
import GamesClient from "@/components/Games/GamesClient";
import { GAME_LEVELS } from "@/constants/gameData";
import { SITE } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Free Swahili Quiz Games — Learn Kenyan Vocabulary",
  description:
    "Test your Swahili with free interactive vocabulary games. Three levels, no sign-up — see how much you already know in one minute.",
  alternates: { canonical: "/games" },
  openGraph: {
    title: "Free Swahili Quiz — How Much Do You Know?",
    description: "Three levels of Swahili vocabulary games. Free, no sign-up.",
    url: "/games",
  },
};

const gameJsonLd = {
  "@context": "https://schema.org",
  "@type": "Quiz",
  name: "Swahili Vocabulary Quiz",
  description:
    "A free three-level Swahili vocabulary quiz covering Kenyan food, household items, and daily actions.",
  educationalLevel: "Beginner",
  inLanguage: "sw",
  about: { "@type": "Thing", name: "Swahili language" },
  educationalAlignment: {
    "@type": "AlignmentObject",
    alignmentType: "educationalSubject",
    targetName: "Swahili language",
  },
  hasPart: GAME_LEVELS.map((level) => ({
    "@type": "Quiz",
    name: level.title,
    description: level.subtitle,
    numberOfQuestions: level.items.length,
  })),
  provider: { "@type": "Organization", name: SITE.name, url: SITE.url },
};

export default function GamesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(gameJsonLd) }}
      />
      <Suspense fallback={null}>
        <GamesClient />
      </Suspense>
    </>
  );
}
