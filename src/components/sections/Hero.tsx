"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100svh] overflow-hidden bg-forest-dark text-cream"
    >
      {/* Background image with Ken Burns + scroll parallax */}
      <motion.div
        style={reduced ? undefined : { y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
      >
        <div className="ken-burns absolute inset-0">
          <Image
            src="https://images.pexels.com/photos/1926811/pexels-photo-1926811.jpeg?auto=compress&cs=tinysrgb&w=3840"
            alt="Candle-lit luxury spa sanctuary with fresh frangipani blossoms, warm towels, and basalt stones at Niraante Wellness"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-forest-dark/70 via-forest-dark/40 to-forest-dark/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-dark/60 via-transparent to-transparent" />
      </motion.div>

      {/* Subtle fast reveal fade on mount */}
      {!reduced && (
        <motion.div
          initial={{ opacity: 0.45 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 bg-forest-dark pointer-events-none"
        />
      )}

      <motion.div
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 pt-40 pb-24 min-h-[100svh] flex flex-col justify-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05, duration: 0.4 }}
          className="flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-blush"
        >
          <Sparkles size={14} />
          Relax · Refresh · Rejuvenate · Hathijan, Ahmedabad
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-4xl font-display text-5xl sm:text-7xl lg:text-8xl font-medium leading-[1.02] text-balance"
        >
          Experience True <span className="font-script text-blush block sm:inline">Luxury</span> &amp; Wellness.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="mt-7 max-w-xl text-base sm:text-lg text-cream/85 leading-relaxed text-pretty"
        >
          Step into Niraante Wellness, Ahmedabad&apos;s luxurious wellness and spa center
          at Radhe Upavan Resort, where peace and comfort welcome you the moment you enter.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28, duration: 0.4 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Button href="/book" variant="secondary" size="lg">
            Book your visit <ArrowRight size={18} />
          </Button>
          <Button href="/services" variant="ghost" size="lg" className="text-cream hover:bg-cream/10">
            Explore the menu
          </Button>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.4em] text-cream/60">
            Scroll
          </span>
          <motion.div
            animate={reduced ? undefined : { y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="h-10 w-px bg-gradient-to-b from-blush to-transparent"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
