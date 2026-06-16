import type { Metadata } from 'next';
import Link from 'next/link';
import { GameCanvas } from '@/components/Games/GameCanvas';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES, GAME_LEVELS } from '@/constants/gameData';
import type { LevelId } from '@/types/game';

export const metadata: Metadata = {
  title: 'Game Arcade — Swahili Platform',
  description:
    'Test your Swahili vocabulary with three interactive levels: quick-fire carousel, tap-and-connect matching, and 3D flip cards.',
};

interface GamesPageProps {
  searchParams: Promise<{ level?: string }>;
}

const parseLevelId = (raw: string | undefined): LevelId => {
  const parsed = parseInt(raw ?? '2', 10);
  if (parsed === 2 || parsed === 3) return parsed as LevelId;
  return 2;
};

const Level3Paywall = () => {
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.level3Lock);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center px-6 py-20">
      <div className="max-w-xl w-full text-center">
        {/* Lock icon */}
        <div className="w-20 h-20 rounded-3xl bg-[#004AAD] flex items-center justify-center text-3xl mx-auto mb-8 shadow-lg shadow-blue-200/50">
          🔒
        </div>

        <span className="inline-block bg-amber-50 text-amber-700 text-xs font-bold tracking-wide uppercase px-4 py-2 rounded-full border border-amber-200 mb-6">
          Level 3 — Advanced
        </span>

        <h1
          className="text-[#0F172A] font-extrabold leading-tight tracking-tight mb-5"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)' }}
        >
          UNLOCK THE
          <br />
          <span className="text-[#004AAD]">FINAL LEVEL</span>
        </h1>

        <p className="text-slate-500 text-lg leading-relaxed mb-4">
          You have made it to the most challenging round — Swahili action verbs
          with 3D flip cards.
        </p>

        <p className="text-slate-500 text-base leading-relaxed mb-10">
          To unlock Level 3, claim your{' '}
          <strong className="text-[#0F172A] font-bold">
            free 30-minute live trial session
          </strong>{' '}
          with a native Kenyan coach. No credit card. No commitment. Just real
          Swahili.
        </p>

        {/* CTA cards */}
        <div className="flex flex-col gap-4 mb-10">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-green-500 text-white font-extrabold text-lg px-8 py-5 rounded-2xl transition-all duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-300 shadow-lg shadow-green-200/50"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Claim Free Trial on WhatsApp
          </a>

          <p className="text-slate-400 text-sm">
            Already booked?{' '}
            <a
              href="/games?level=3&unlocked=true"
              className="text-[#004AAD] font-semibold hover:underline underline-offset-4 focus-visible:outline-none focus-visible:underline"
            >
              Enter your access code →
            </a>
          </p>
        </div>

        {/* What you unlock */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 text-left">
          <p className="text-[#0F172A] font-bold text-sm mb-4">
            What your free trial includes:
          </p>
          <ul className="flex flex-col gap-3">
            {[
              '30 minutes with a native Nairobi coach',
              'Personalised vocabulary assessment',
              'Custom 12-week learning roadmap',
              'Full Level 3 game access unlocked',
              'Access to student WhatsApp community',
            ].map((benefit) => (
              <li key={benefit} className="flex items-center gap-3 text-slate-600 text-sm">
                <span
                  className="w-5 h-5 rounded-full bg-green-50 border border-green-200 flex items-center justify-center flex-shrink-0"
                  aria-hidden="true"
                >
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M2 5l2 2 4-4" stroke="#22c55e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                {benefit}
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-8 text-slate-400 text-sm">
          <Link
            href="/games?level=2"
            className="text-[#004AAD] hover:underline underline-offset-4 font-medium focus-visible:outline-none focus-visible:underline"
          >
            ← Go back to Level 2
          </Link>
        </p>
      </div>
    </div>
  );
};

export default async function GamesPage({ searchParams }: GamesPageProps) {
  const params = await searchParams;
  const levelId = parseLevelId(params.level);
  const isUnlocked = params.level === '3' && 'unlocked' in params;

  // Level 3 paywall — only bypass if explicitly unlocked
  if (levelId === 3 && !isUnlocked) {
    return <Level3Paywall />;
  }

  const level = GAME_LEVELS.find((l) => l.id === levelId);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Nav breadcrumb */}
      <div className="bg-white border-b border-slate-200 px-6 lg:px-12 py-4">
        <div className="max-w-7xl mx-auto flex items-center gap-3 text-sm">
          <Link
            href="/"
            className="text-slate-500 hover:text-[#004AAD] transition-colors font-medium focus-visible:outline-none focus-visible:underline"
          >
            Home
          </Link>
          <span className="text-slate-300" aria-hidden="true">/</span>
          <span className="text-[#0F172A] font-semibold">Game Arcade</span>
          <span className="text-slate-300" aria-hidden="true">/</span>
          <span className="text-[#004AAD] font-semibold">Level {levelId}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid lg:grid-cols-3 gap-12 lg:gap-16 items-start">

          {/* Left — context panel */}
          <div className="lg:sticky lg:top-20">
            <p className="text-[#004AAD] font-semibold text-sm tracking-widest uppercase mb-4">
              Game Arcade
            </p>
            <h1
              className="text-[#0F172A] font-extrabold leading-tight tracking-tight mb-5"
              style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)' }}
            >
              LEVEL {levelId}:
              <br />
              <span className="text-[#004AAD]">{level?.title.toUpperCase()}</span>
            </h1>
            <p className="text-slate-500 text-base leading-relaxed mb-8">
              {level?.subtitle}
            </p>

            {/* Level selector */}
            <div className="flex flex-col gap-2">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
                Choose level
              </p>
              {GAME_LEVELS.filter((l) => l.id !== 1).map((l) => (
                <Link
                  key={l.id}
                  href={`/games?level=${l.id}`}
                  className={`flex items-center gap-3 p-4 rounded-xl border transition-all duration-200 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004AAD] ${
                    l.id === levelId
                      ? 'border-[#004AAD] bg-blue-50 text-[#004AAD]'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <span className="text-xl" aria-hidden="true">
                    {l.id === 2 ? '🏠' : '🎬'}
                  </span>
                  <span>Level {l.id} — {l.title}</span>
                  {l.id === 3 && (
                    <span className="ml-auto text-xs bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full border border-amber-200">
                      Locked
                    </span>
                  )}
                </Link>
              ))}
            </div>

            {/* WhatsApp nudge */}
            <div className="mt-8 p-5 bg-white rounded-2xl border border-slate-200">
              <p className="text-[#0F172A] font-bold text-sm mb-1">
                Struggling with a word?
              </p>
              <p className="text-slate-500 text-xs leading-relaxed mb-4">
                Our coaches are online right now. Ask anything via WhatsApp.
              </p>
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#25D366] font-semibold text-sm hover:underline underline-offset-4 focus-visible:outline-none focus-visible:underline"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Chat with a coach now
              </a>
            </div>
          </div>

          {/* Right — game canvas */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl border border-slate-200 p-8 lg:p-10">
              <GameCanvas levelId={levelId} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
