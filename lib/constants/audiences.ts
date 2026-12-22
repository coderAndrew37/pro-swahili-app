export interface Audience {
  id: string;
  eyebrow: string;
  headline: string;
  accent: string;
  rate: string;
  intro: string;
  points: readonly { title: string; body: string }[];
  faq: readonly { id: string; question: string; answer: string }[];
}

export const AUDIENCES: readonly Audience[] = [
  {
    id: "diplomats",
    eyebrow: "Diplomats & Embassy Staff",
    headline: "Posted to Kenya.",
    accent: "Speak the language.",
    rate: "$30 / session",
    intro:
      "A diplomatic posting to Kenya is daily life in a country where Swahili is spoken in every street, market, and meeting room that matters. Walking in with functional Swahili signals respect and builds trust in ways English alone cannot.",
    points: [
      {
        title: "Practical from session one",
        body: "Lessons focus on the Swahili you actually need — greetings, markets, transport, formal introductions, and the phrases that make everyday life in Nairobi easier immediately.",
      },
      {
        title: "Professional register covered",
        body: "For official engagements, meetings, and diplomatic functions, Divinar covers the formal vocabulary and cultural context a posting at that level requires.",
      },
      {
        title: "Flexible scheduling",
        body: "Sessions are arranged around your schedule and timezone — evenings, weekends, and short-notice slots when your calendar allows.",
      },
      {
        title: "Also for embassy household context",
        body: "Understanding the language your staff and local community use daily is itself a form of diplomacy. Many of Divinar's diplomatic clients work on this in parallel with official vocabulary.",
      },
    ],
    faq: [
      {
        id: "dip-1",
        question: "How quickly can I pick up functional Swahili?",
        answer:
          "Most adult learners with regular sessions reach functional daily Swahili — greetings, directions, markets, basic conversation — within a few weeks of consistent practice. Formal and professional register takes longer and is built progressively on that foundation.",
      },
      {
        id: "dip-2",
        question: "Can sessions be arranged around my embassy schedule?",
        answer:
          "Yes. Divinar teaches clients across different timezones and professions and is experienced in working around demanding or irregular schedules. Message her on WhatsApp to discuss timing.",
      },
      {
        id: "dip-3",
        question: "Is this suitable for the whole diplomatic household?",
        answer:
          "Lessons are one-on-one per client. If multiple household members want lessons, each would have their own scheduled sessions. Message Divinar to discuss options.",
      },
    ],
  },
  {
    id: "spouses",
    eyebrow: "Foreign Spouses",
    headline: "Kenya is home now.",
    accent: "Swahili makes it real.",
    rate: "$30 / session",
    intro:
      "Moving to Kenya as a foreign spouse means navigating a new country, a new community, and often a new family — without the language that ties it all together. Swahili is the difference between feeling like a guest and feeling like you belong.",
    points: [
      {
        title: "Real conversational Swahili",
        body: "The Swahili spoken in Nairobi's neighbourhoods, markets, and family gatherings is different from what most courses teach. Divinar teaches the language as it is actually spoken.",
      },
      {
        title: "Cultural context alongside the language",
        body: "Language and culture are inseparable. Lessons naturally include the social context — how to address elders, what phrases carry weight in family settings, and what is expected in different situations.",
      },
      {
        title: "Build confidence at your own pace",
        body: "There is no fixed syllabus to rush through. Lessons move at the pace that feels right — faster in areas you use every day, slower where you want to be more precise.",
      },
      {
        title: "Support between sessions",
        body: "Questions that come up in daily life — a word you heard at the market, a phrase a family member used — can be sent to Divinar on WhatsApp between lessons.",
      },
    ],
    faq: [
      {
        id: "sp-1",
        question: "I have no Swahili at all. Is that fine?",
        answer:
          "Completely fine. Divinar teaches from absolute beginner level. Your first sessions focus on the most immediately useful greetings and phrases for daily life.",
      },
      {
        id: "sp-2",
        question: "Can lessons focus on what I actually need day to day?",
        answer:
          "Yes — that is the point of one-on-one lessons. The curriculum is built around your life, not a fixed textbook sequence.",
      },
      {
        id: "sp-3",
        question: "What if I want to learn alongside my children?",
        answer:
          "Children and adults have separate sessions since the pace and approach differ significantly. Message Divinar to discuss scheduling both.",
      },
    ],
  },
  {
    id: "children",
    eyebrow: "Diaspora-Born Children",
    headline: "Roots kept alive",
    accent: "through language.",
    rate: "$20 / session",
    intro:
      "Children born outside Kenya to African parents grow up between two worlds. Swahili is often the language of grandparents, extended family, and the 'home' country they visit — and losing it means losing direct access to that part of themselves.",
    points: [
      {
        title: "Child-friendly pace",
        body: "Lessons are structured around how children learn — short focused activities, games, songs, and plenty of encouragement. The approach adapts to the child's age and attention span.",
      },
      {
        title: "Cultural grounding",
        body: "Language is woven into stories, traditions, and the everyday. Kenyan cultural context is built in, so children understand not just words but what those words mean to their family.",
      },
      {
        title: "Bridges the gap with family",
        body: "Many parents sign up specifically so children can speak directly with grandparents or cousins in Kenya. Divinar has taught many children with exactly this goal.",
      },
      {
        title: "Supports children at all levels",
        body: "Some children arrive with partial Swahili from home — some with none at all. Lessons start wherever the child currently is, with no pressure to have any prior knowledge.",
      },
    ],
    faq: [
      {
        id: "ch-1",
        question: "What is the youngest age you teach?",
        answer:
          "Children from age 6. Below that age, one-on-one online lessons are generally not effective — message Divinar on WhatsApp if you have a younger child to discuss options.",
      },
      {
        id: "ch-2",
        question: "My child speaks no Swahili at all. Is that a problem?",
        answer:
          "Not at all. Many of Divinar's diaspora students start from zero. Lessons begin with the most immediate and culturally meaningful vocabulary and build from there.",
      },
      {
        id: "ch-3",
        question: "Does the parent need to be present during sessions?",
        answer:
          "Message Divinar to discuss what works best for your child's age and situation. For younger children especially, having a parent nearby is usually helpful.",
      },
      {
        id: "ch-4",
        question: "How do I know if my child is making progress?",
        answer:
          "Divinar is reachable between sessions on WhatsApp and can give you a direct account of how your child is doing and what to practise between lessons.",
      },
    ],
  },
  {
    id: "adults",
    eyebrow: "General Adult Learners",
    headline: "Any reason.",
    accent: "Any level.",
    rate: "$30 / session",
    intro:
      "Not everyone learning Swahili is a diplomat or moving to Kenya. Some learn because they travel East Africa frequently. Some because a partner or friend speaks it. Some simply because they want to — and that is a perfectly good reason.",
    points: [
      {
        title: "Beginner to advanced",
        body: "Whether you are starting from zero or looking to sharpen fluency and accent after years of speaking, lessons are built around where you are now.",
      },
      {
        title: "Travel, work, or personal",
        body: "If you need Swahili for travel across Kenya and Tanzania, for work with East African partners, or just for conversation — the lesson focus is shaped around your actual use case.",
      },
      {
        title: "Pronunciation and authenticity",
        body: "Learning from a native Kenyan speaker means you learn pronunciation, rhythm, and idiom as it actually sounds — not a sanitised classroom version of the language.",
      },
      {
        title: "No fixed commitment",
        body: "Sessions are pay-per-lesson. No monthly subscriptions, no long-term contracts. Book as frequently as suits your schedule and budget.",
      },
    ],
    faq: [
      {
        id: "ad-1",
        question: "I already speak some Swahili. Can you work with that?",
        answer:
          "Yes. Divinar assesses your current level through conversation at the start and builds from there. Intermediate and advanced learners focus on fluency, idiom, pronunciation accuracy, and natural pacing.",
      },
      {
        id: "ad-2",
        question:
          "I only want basic phrases for a holiday. Is that worth doing?",
        answer:
          "Absolutely — even a few sessions focused on the most useful travel phrases and cultural etiquette can significantly change how you experience a trip. Message Divinar to discuss what a focused short-term plan would look like.",
      },
      {
        id: "ad-3",
        question: "How often should I have lessons to make real progress?",
        answer:
          "That depends on your goals and schedule. Message Divinar on WhatsApp — she will give you an honest recommendation based on what you are trying to achieve.",
      },
    ],
  },
] as const;

export const AUDIENCE_COMPARISON = [
  {
    audience: "Diplomats",
    rate: "$30 / session",
    age: "Adult",
    level: "All levels",
    focus: "Professional & daily Swahili",
  },
  {
    audience: "Foreign Spouses",
    rate: "$30 / session",
    age: "Adult",
    level: "All levels",
    focus: "Conversational & community",
  },
  {
    audience: "Diaspora Children",
    rate: "$20 / session",
    age: "6 – 18 yrs",
    level: "All levels",
    focus: "Cultural connection & fluency",
  },
  {
    audience: "Adult Learners",
    rate: "$30 / session",
    age: "18+",
    level: "All levels",
    focus: "Travel, work, or personal",
  },
] as const;
