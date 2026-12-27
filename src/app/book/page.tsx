import { Suspense } from "react";
import type { Metadata } from "next";
import { Clock, ShieldCheck, CalendarClock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { BookingForm } from "@/components/booking/BookingForm";
import { BookingHero } from "@/components/booking/BookingHero";

export const metadata: Metadata = {
  title: "Book Your Visit",
  description:
    "Reserve a massage, therapy, or body treatment at Niraante Wellness in Hathijan, Ahmedabad. Free booking — confirmed by WhatsApp. Appointment required before visiting.",
  alternates: { canonical: "/book" },
};

export const dynamic = "force-static";

const ETIQUETTE = [
  {
    icon: Clock,
    title: "Arrive 25 Minutes Early",
    body: "Unwind in our waiting lounge with warm herbal tea and soothing music before your therapy begins.",
  },
  {
    icon: CalendarClock,
    title: "4-Hour Reschedule Notice",
    body: "Please notify us at least 4 hours prior to reschedule or cancel (50% fee under 4 hours; full charge for no-shows).",
  },
  {
    icon: ShieldCheck,
    title: "Purely Therapeutic Care",
    body: "We maintain a strictly professional sanctuary. Please switch off mobile phones and leave valuables at home.",
  },
];

export default function BookPage() {
  return (
    <>
      <BookingHero />

      <section className="bg-cream py-16 sm:py-24">
        <Container size="wide">
          <Suspense
            fallback={
              <div className="h-[600px] flex items-center justify-center text-ink-muted">
                Loading booking…
              </div>
            }
          >
            <BookingForm />
          </Suspense>

          <div className="mt-16 rounded-3xl border border-forest/10 bg-cream-warm/70 p-8 sm:p-10">
            <p className="text-xs uppercase tracking-[0.28em] text-gold-dark text-center">
              Before you arrive
            </p>
            <h2 className="mt-2 font-display text-3xl text-forest-dark text-center">
              Spa etiquette &amp; appointment guidelines
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {ETIQUETTE.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex gap-4 items-start">
                    <div className="shrink-0 rounded-full bg-forest text-blush p-2.5">
                      <Icon size={18} />
                    </div>
                    <div>
                      <h3 className="font-display text-xl text-forest-dark">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-ink-muted leading-relaxed text-pretty">
                        {item.body}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
