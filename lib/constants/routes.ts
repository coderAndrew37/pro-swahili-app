export const ROUTES = {
  home: "/",
  howItWorks: "/how-it-works",
  pricing: "/pricing",
  games: "/games",
  kids: "/swahili-lessons-for-kids",
  expats: "/swahili-lessons-for-expats",
  group: "/group-swahili-lessons",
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
    note: "Age-paced live sessions from $20",
  },
  {
    href: ROUTES.expats,
    label: "Swahili for expats & relocators",
    note: "Everyday greetings, culture & survival phrases",
  },
  {
    href: ROUTES.group,
    label: "Group Swahili classes",
    note: "Practice conversation with peers on Google Meet",
  },
  {
    href: ROUTES.games,
    label: "Interactive Swahili games",
    note: "Warm up vocabulary before booking",
  },
] as const;
