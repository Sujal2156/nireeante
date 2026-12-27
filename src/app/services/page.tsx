import type { Metadata } from "next";
import { Gift, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { CategoryTabs } from "@/components/services/CategoryTabs";
import { PriceList } from "@/components/services/PriceList";
import { env } from "@/lib/env";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description:
    "Explore the full Niraante Wellness menu in Hathijan, Ahmedabad — Spa Therapies, Advance Ayurvedic & Hot Stone Therapies, Facials, Scrubs & Wraps, Express Therapies, and Couple Packages.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const giftMessage = encodeURIComponent(
    `Hello ${env.business.name}, I'd like to inquire about a Spa Gift Certificate.`,
  );

  return (
    <>
      <section className="relative pt-36 pb-16 sm:pt-44 sm:pb-20 bg-forest text-cream overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-forest-dark to-forest" />
        <Container className="relative text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-blush">
            The Niraante Menu
          </p>
          <h1 className="mt-4 font-display text-5xl sm:text-7xl font-medium text-balance">
            Every treatment, every <span className="font-script text-blush">price</span>.
          </h1>
          <p className="mt-5 max-w-xl mx-auto text-cream/80 text-pretty">
            From 30-minute express therapies and botanical scrubs to 150-minute
            spa sojourns and couple packages. Filter by category or browse the full price list below.
          </p>
        </Container>
      </section>

      <section className="bg-cream py-20 sm:py-24">
        <Container size="wide">
          <CategoryTabs />
        </Container>
      </section>

      <section className="bg-cream-warm py-20 sm:py-24">
        <Container>
          <PriceList />

          <div className="mt-10 rounded-3xl border border-forest/15 bg-cream p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
            <div className="flex items-start gap-4 text-center sm:text-left">
              <div className="hidden sm:flex shrink-0 rounded-full bg-forest text-blush p-3.5">
                <Gift size={22} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-gold-dark">
                  Gift Certificates
                </p>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl text-forest-dark">
                  Gift a peaceful Niraante escape
                </h2>
                <p className="mt-1.5 text-sm text-ink-muted max-w-xl text-pretty">
                  Perfect for birthdays, anniversaries, Mother&apos;s Day, corporate
                  rewards, or saying thank you. Reach out to arrange a personalised spa voucher.
                </p>
              </div>
            </div>
            <Button
              href={`https://wa.me/${env.business.whatsapp}?text=${giftMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="md"
              className="shrink-0"
            >
              <MessageCircle size={16} />
              Inquire on WhatsApp
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
