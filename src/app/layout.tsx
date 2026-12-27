import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Dancing_Script, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { FloatingConcierge } from "@/components/layout/FloatingConcierge";
import { Toaster } from "sonner";
import { LocalBusinessJsonLd } from "@/components/seo/JsonLd";
import { env } from "@/lib/env";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-cormorant",
});

const dancing = Dancing_Script({
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
  variable: "--font-dancing",
});

export const viewport: Viewport = {
  themeColor: "#2e3d33",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  title: {
    default: `${env.business.name} — Luxury Spa & Wellness in Hathijan, Ahmedabad`,
    template: `%s · ${env.business.name}`,
  },
  description:
    "Experience true luxury and wellness at Niraante Wellness, Ahmedabad’s serene wellness and spa center at Radhe Upavan Resort, Hathijan. Signature massages, therapies, and body treatments by appointment.",
  keywords: [
    "Niraante Wellness",
    "Niraante Wellness Ahmedabad",
    "spa Ahmedabad",
    "luxury spa Hathijan Ahmedabad",
    "Radhe Upavan Resort spa",
    "swedish massage Ahmedabad",
    "balinese therapy Ahmedabad",
    "indian abhyanga Ahmedabad",
    "potli massage Ahmedabad",
    "hot stone therapy Ahmedabad",
    "thai heal massage Ahmedabad",
    "couple spa package Ahmedabad",
    "wellness center Ahmedabad",
    "spa Gujarat",
  ],
  alternates: env.hasPublicSiteUrl ? { canonical: "/" } : undefined,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: env.hasPublicSiteUrl ? env.siteUrl : undefined,
    siteName: env.business.name,
    title: `${env.business.name} — Luxury Spa & Wellness in Hathijan, Ahmedabad`,
    description:
      "Step into Niraante Wellness, Ahmedabad’s luxurious wellness and spa center at Radhe Upavan Resort, Hathijan. Relax. Refresh. Rejuvenate.",
    images: [
      {
        url: "https://images.pexels.com/photos/1926811/pexels-photo-1926811.jpeg?auto=compress&cs=tinysrgb&w=1600",
        width: 1200,
        height: 630,
        alt: env.business.name,
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${env.business.name} — Luxury Spa & Wellness in Hathijan, Ahmedabad`,
    description:
      "Step into Niraante Wellness, Ahmedabad’s luxurious wellness and spa center at Radhe Upavan Resort, Hathijan. Relax. Refresh. Rejuvenate.",
    images: [
      "https://images.pexels.com/photos/1926811/pexels-photo-1926811.jpeg?auto=compress&cs=tinysrgb&w=1600",
    ],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${cormorant.variable} ${dancing.variable}`}
    >
      <body className="relative min-h-screen flex flex-col antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-forest focus:text-cream focus:px-4 focus:py-2 focus:rounded"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <Header />
        <main id="main" className="relative flex-1">
          {children}
        </main>
        <Footer />
        <FloatingConcierge />
        <Toaster
          position="top-center"
          richColors
          toastOptions={{
            style: {
              fontFamily: "var(--font-inter)",
            },
          }}
        />
        <LocalBusinessJsonLd />
      </body>
    </html>
  );
}