import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center px-6">
      <div className="text-center max-w-lg">
        {/* 404 illustration */}
        <div className="text-[#E86B1C] text-9xl font-extrabold mb-4">404</div>
        <div className="w-20 h-1 bg-[#E86B1C] mx-auto mb-6" />

        <h1 className="text-[#0A1628] font-extrabold text-3xl mb-4">
          Page Not Found
        </h1>
        <p className="text-slate-500 text-base leading-relaxed mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back on track.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <Button variant="primary" size="lg">
              Back to Home
            </Button>
          </Link>
          <Link href="/games">
            <Button variant="secondary" size="lg">
              Try the Quiz
            </Button>
          </Link>
        </div>

        {/* Quick links */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
          <Link href="/how-it-works" className="text-slate-500 hover:text-[#E86B1C] transition-colors">
            How It Works
          </Link>
          <span className="text-slate-300">·</span>
          <Link href="/pricing" className="text-slate-500 hover:text-[#E86B1C] transition-colors">
            Pricing
          </Link>
          <span className="text-slate-300">·</span>
          <Link href="/contact" className="text-slate-500 hover:text-[#E86B1C] transition-colors">
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
}