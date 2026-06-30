import { Footer } from '@/components/Shared/Footer';
import { Navbar } from '@/components/Shared/Navbar';
import { StickyCTA } from '@/components/Shared/StickyCTA';
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://divinarswahili.com'), // TODO: confirm domain with Divinar
  title: {
    default: 'Divinar Nyangarisa — Online Swahili Tutor | Kids & Adults',
    template: '%s | Divinar Nyangarisa Swahili',
  },
  description:
    'Live 1-on-1 Swahili lessons for children and adults with Divinar Nyangarisa — native Kenyan tutor, translator, and transcriber. Beginners to advanced. Diplomats, foreign spouses, and diaspora families welcome.',
  keywords: [
    'online Swahili tutor',
    'Swahili lessons for kids',
    'Swahili lessons for adults',
    'Swahili for diplomats',
    'native Kenyan Swahili teacher',
    'Swahili translation services',
    'Divinar Nyangarisa',
  ],
  openGraph: {
    title: 'Divinar Nyangarisa — Online Swahili Tutor',
    description:
      'Live 1-on-1 Swahili lessons for children and adults. Native Kenyan tutor. Beginners to advanced.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Divinar Nyangarisa — Online Swahili Tutor',
    description:
      'Native Kenyan tutor offering live 1-on-1 Swahili lessons for kids and adults. Also translation & transcription.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased text-[#1A1A1A] bg-white">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <StickyCTA />
      </body>
    </html>
  );
}