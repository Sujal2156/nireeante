import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Dancing_Script, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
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
    default: `${env.business.name} — Luxury Spa & Wellness in Astron Chowk, Rajkot`,
    template: `%s · ${env.business.name}`,
  },
  description:
    "Lux Spa & Wellness is a luxury wellness sanctuary in Astron Chowk, Rajkot — offering signature massages, therapies, and body treatments by professional North-East therapists. Appointment required.",
  keywords: [
    "spa Rajkot",
    "spa Astron Chowk",
    "massage Rajkot",
    "deep tissue massage Rajkot",
    "aroma oil massage Rajkot",
    "dry massage Rajkot",
    "russian massage Rajkot",
    "massage gun therapy Rajkot",
    "cream scrub gel therapy Rajkot",
    "Lux Spa & Wellness",
    "wellness Rajkot",
    "spa Gujarat",
    "professional therapists Rajkot",
  ],
  alternates: env.hasPublicSiteUrl ? { canonical: "/" } : undefined,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: env.hasPublicSiteUrl ? env.siteUrl : undefined,
    siteName: env.business.name,
    title: `${env.business.name} — Luxury Spa & Wellness in Astron Chowk, Rajkot`,
    description:
      "Signature massages, therapies, and body treatments by professional North-East therapists in Astron Chowk, Rajkot. Appointment required.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: env.business.name,
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${env.business.name} — Luxury Spa & Wellness in Astron Chowk, Rajkot`,
    description:
      "Signature massages, therapies, and body treatments by professional North-East therapists in Astron Chowk, Rajkot. Appointment required.",
    images: [
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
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
      className={`${inter.variable} ${cormorant.variable} ${dancing.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-forest focus:text-cream focus:px-4 focus:py-2 focus:rounded"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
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