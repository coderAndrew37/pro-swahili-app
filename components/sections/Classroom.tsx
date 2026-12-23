// components/sections/Classroom.tsx
import Link from "next/link";
import {
  ArrowUpRight,
  Captions,
  Globe,
  MessageSquareHeart,
  TrendingUp,
  Users,
  Video,
} from "lucide-react";
import { ROUTES } from "@/lib/constants/routes";

const FEATURES = [
  {
    step: "01",
    icon: Users,
    title: "One-on-one or group",
    desc: "Have my full attention, or learn and practise with others on a live Google Meet call.",
    href: ROUTES.group,
    linkLabel: "Explore group lessons",
  },
  {
    step: "02",
    icon: TrendingUp,
    title: "We start at your level",
    desc: "First word or fifth year, the lesson picks up where you are.",
  },
  {
    step: "03",
    icon: MessageSquareHeart,
    title: "You speak, I guide",
    desc: "You practise everyday conversation and I correct your pronunciation as you go.",
  },
  {
    step: "04",
    icon: Globe,
    title: "Culture comes with it",
    desc: "Learn what to say, and when and why Kenyans say it.",
    href: ROUTES.expats,
    linkLabel: "Swahili for expats",
  },
  {
    step: "05",
    icon: Video,
    title: "Replay it later",
    desc: "I record each session so you can go back over it.",
  },
  {
    step: "06",
    icon: Captions,
    title: "Help between lessons",
    desc: "Stuck on a word? Send me a WhatsApp message.",
  },
] as const;

export const Classroom = () => (
  <section
    id="classroom"
    className="section"
    aria-labelledby="classroom-heading"
  >
    <div className="container-x">
      <div className="text-center max-w-xl mx-auto mb-10">
        <p className="eyebrow mb-2">What a lesson looks like</p>
        <h2 id="classroom-heading" className="h-section">
          Online Swahili classes with{" "}
          <span className="text-accent">real conversation.</span>
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {FEATURES.map(({ step, icon: Icon, title, desc, ...rest }) => (
          <article
            key={title}
            className="card p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="w-10 h-10 rounded-xl bg-accent-soft text-accent flex items-center justify-center">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="text-xs font-mono text-muted">{step}</span>
              </div>
              <h3 className="h-card mb-2">{title}</h3>
              <p className="text-muted text-[15px] leading-relaxed">{desc}</p>
            </div>

            {"href" in rest && rest.href ? (
              <Link
                href={rest.href}
                className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline underline-offset-4"
              >
                {rest.linkLabel}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            ) : null}
          </article>
        ))}
      </div>
    </div>
  </section>
);
