import { SITE } from "@/lib/constants/site";
import type { Metadata, Viewport } from "next";
import "./globals.css";

import { Poppins, Roboto } from "next/font/google";
import { Navbar } from "@/components/Shared/Navbar";
import { Footer } from "@/components/Shared/Footer";
import { StickyCTA } from "@/components/Shared/StickyCTA";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});
const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default:
      "Swahili Lessons Online with a Native Kenyan Tutor | Swahili Platform",
    template: "%s | Swahili Platform",
  },
  description: SITE.description,
  keywords: [
    "learn Swahili online",
    "Swahili lessons",
    "native Kenyan Swahili tutor",
    "Swahili tutor online",
    "Kiswahili lessons",
    "Swahili for beginners",
    "online Swahili classes",
    "Swahili teacher Kenya",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: SITE.name,
    title: "Swahili Lessons Online with a Native Kenyan Tutor",
    description: SITE.description,
    locale: "en_US",
    images: [
      {
        url: "/og-image.jpg", // 1200×630 — create this
        width: 1200,
        height: 630,
        alt: "Divinar, native Kenyan Swahili tutor, teaching online",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Swahili Lessons Online with a Native Kenyan Tutor",
    description: SITE.description,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1220" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${poppins.variable} ${roboto.variable}`}
    >
      <body className="font-sans bg-surface text-ink antialiased">
        <Navbar />
        {children}
        <Footer />
        <StickyCTA />
      </body>
    </html>
  );
}
