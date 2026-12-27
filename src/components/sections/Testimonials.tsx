"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const TESTIMONIALS = [
  {
    name: "Priya M.",
    role: "Software Engineer, Ahmedabad",
    quote:
      "Sports Therapy was exactly what my back needed after months of desk work. The therapist knew precisely where the tension was and worked through it methodically. I walked out feeling two inches taller.",
    rating: 5,
  },
  {
    name: "Rohit S.",
    role: "Marathon Runner",
    quote:
      "Balinese Therapy and Thai Heal are now a fixed part of my recovery routine. The acupressure and assisted stretches work wonders on tight calves and quads. The therapists truly understand athletic bodies.",
    rating: 5,
  },
  {
    name: "Anjali D.",
    role: "Homemaker",
    quote:
      "Booked the Aroma Therapy and Niraante Glow Facial for my birthday — warm herbal tea, serene ambiance, the works. It was the most relaxed I've felt in years. The Exotic Whitening Scrub is next on my list.",
    rating: 5,
  },
  {
    name: "Karan P.",
    role: "Business Owner, Ahmedabad",
    quote:
      "Stopped in for the Oriental Back Massage between meetings. 30 minutes and my shoulders felt brand new. Professional, peaceful, and the therapists are incredibly skilled. Will return on my next visit.",
    rating: 5,
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);
  const prev = () =>
    setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  useEffect(() => {
    if (paused || reduced) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % TESTIMONIALS.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, [paused, reduced]);

  const t = TESTIMONIALS[index];

  return (
    <section
      className="bg-cream py-24 sm:py-32"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <Container size="narrow">
        <SectionHeading
          eyebrow="Kind words"
          title={<>What our guests <span className="font-script text-gold-dark">say</span>.</>}
        />

        <div className="relative mt-14">
          <Quote
            className="absolute -top-4 left-1/2 -translate-x-1/2 text-blush"
            size={56}
            strokeWidth={1}
          />

          <div className="relative min-h-[180px] sm:min-h-[160px] mt-12">
            <AnimatePresence mode="wait">
              <motion.figure
                key={index}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45 }}
                className="text-center"
              >
                <blockquote className="font-display text-2xl sm:text-3xl text-forest-dark leading-snug text-balance">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-7">
                  <div className="flex justify-center gap-0.5 text-gold mb-2">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                    ))}
                  </div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs uppercase tracking-[0.18em] text-ink-muted mt-1">
                    {t.role}
                  </div>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="rounded-full border border-forest/20 p-2 text-forest hover:bg-forest hover:text-cream transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-1.5">
              {TESTIMONIALS.map((_, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className="min-h-[28px] min-w-[28px] px-1.5 flex items-center justify-center transition-all"
                >
                  <span
                    className={`h-1.5 rounded-full transition-all ${
                      i === index ? "w-8 bg-forest" : "w-1.5 bg-forest/30"
                    }`}
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="rounded-full border border-forest/20 p-2 text-forest hover:bg-forest hover:text-cream transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}