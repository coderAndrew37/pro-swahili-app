export const ROUTES = {
  home: "/",
  howItWorks: "/how-it-works",
  pricing: "/pricing",
  games: "/games",
  kids: "/swahili-lessons-for-kids",
  expats: "/swahili-lessons-for-expats",
  translation: "/swahili-translation-services",
  whoWeServe: "/who-we-serve",
  reviews: "/reviews",
  privacy: "/privacy-policy",
  terms: "/terms-of-service",
} as const;

export const RELATED_LEARNING_LINKS = [
  {
    href: ROUTES.kids,
    label: "Swahili lessons for kids",
    note: "One-on-one lessons for ages 6–17, $30",
  },
  {
    href: ROUTES.expats,
    label: "Swahili for expats & diplomats",
    note: "Everyday greetings, culture & survival phrases",
  },
  {
    href: ROUTES.games,
    label: "Interactive Swahili games",
    note: "Warm up vocabulary before booking",
  },
  {
    href: ROUTES.pricing,
    label: "Swahili lesson prices",
    note: "$30 under 18, $40 adults, per 50 minutes",
  },
] as const;
