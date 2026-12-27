"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqJsonLd } from "@/components/seo/JsonLd";

export const FAQS = [
  {
    question: "Where is Niraante Wellness located?",
    answer:
      "We are located at Radhe Upavan Resort, Jashoda Mehmdabad Highway, Hathijan, Ahmedabad - 382445, Gujarat. Ample parking is available at the resort.",
  },
  {
    question: "Do I need an appointment, or can I walk in?",
    answer:
      "Appointment is required before visiting — please take an appointment before you come. Our therapists are usually fully scheduled, especially on weekends. We do not accept walk-ins without a prior booking.",
  },
  {
    question: "What are your opening hours?",
    answer:
      "We are open daily from 10:00 AM to 8:30 PM (Monday through Sunday). Last appointment slot is at 7:30 PM to allow for a full treatment.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept cash (INR), UPI (Google Pay, PhonePe, Paytm), and major debit/credit cards at the spa.",
  },
  {
    question: "Should I arrive early for my appointment?",
    answer:
      "Yes — please arrive 25 minutes prior to your treatment so you can relax in our waiting lounge with warm herbal tea and soothing music before starting your session.",
  },
  {
    question: "Are your therapists certified?",
    answer:
      "Every Niraante Wellness therapist is professionally trained and certified across Spa Therapy, Ayurvedic Advance Therapies, Facials, and Express rituals, with regular skills refreshers. We offer strictly professional therapeutic services.",
  },
  {
    question: "Do you offer Gift Certificates or Packages?",
    answer:
      "Yes. Gift certificates are ideal for special occasions, Mother's Day, corporate rewards, or saying thank you. Please note that treatment packages and memberships are non-refundable, non-transferable, and non-extendable.",
  },
  {
    question: "How do I reschedule or cancel my appointment?",
    answer:
      "A 4-hour cancellation or rescheduling notice is required for all services — please message us on WhatsApp at +91 92271 23366. Cancellations under 4 hours incur a 50% fee, and no-shows are charged in full.",
  },
  {
    question: "What should I know about spa etiquette & health?",
    answer:
      "Please switch off mobile phones, speak softly, and leave valuables at home (jewelry boxes are provided, though we cannot accept liability for personal articles). Consult a doctor before booking if you have skin allergies or medical conditions, and avoid heavy meals, smoking, or alcohol around your visit.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-cream py-24 sm:py-32">
      <Container size="narrow">
        <SectionHeading
          eyebrow="Good to know"
          title={<>Frequently asked <span className="font-script text-gold-dark">questions</span>.</>}
        />

        <div className="mt-12 divide-y divide-forest/10 border-y border-forest/10">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.question}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-sage"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-xl text-forest-dark text-pretty">
                    {f.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="shrink-0 rounded-full border border-forest/20 p-1.5"
                  >
                    <Plus size={16} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-12 text-ink-muted leading-relaxed text-pretty">
                        {f.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Container>
      <FaqJsonLd items={FAQS} />
    </section>
  );
}