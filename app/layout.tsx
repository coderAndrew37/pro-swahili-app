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
    default: `International Online Swahili Tutor for Foreigners | ${SITE.name}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "international online Swahili tutor",
    "Swahili tutor for foreigners",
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

  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: SITE.name,
    title: `International Online Swahili Tutor for Foreigners`,
    description: SITE.description,
    locale: "en_US",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Divinar, international online Swahili tutor for foreigners",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `International Online Swahili Tutor for Foreigners`,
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
