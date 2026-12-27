"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PHOTOS = [
  {
    src: "/images/hero-spa.jpg",
    alt: "Candle-lit spa sanctuary and floating lotus water bowl",
    span: "row-span-2",
  },
  {
    src: "/images/services/ayurveda-potli.jpg",
    alt: "Warm Ayurvedic potli poultices and botanical oils",
    span: "",
  },
  {
    src: "/images/services/facial.jpg",
    alt: "Botanical facial treatment in calm lighting",
    span: "",
  },
  {
    src: "/images/about-sanctuary.jpg",
    alt: "Serene private spa suite with crisp linens",
    span: "row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1000&q=80",
    alt: "Hot stone massage therapy detail",
    span: "",
  },
  {
    src: "/images/services/scrub-wrap.jpg",
    alt: "Artisanal sea salt scrubs and botanical wraps",
    span: "",
  },
];

export function Gallery() {
  return (
    <section className="bg-cream-warm py-24 sm:py-32">
      <Container size="wide">
        <SectionHeading
          eyebrow="Inside Niraante Wellness"
          title={
            <>
              A space designed to <span className="font-script text-gold-dark">slow you down</span>.
            </>
          }
          subtitle="Quiet rooms, soft light, and details considered down to the last ray of light."
        />

        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 grid-rows-[200px_200px_200px] sm:grid-rows-[260px_260px_260px] gap-3 sm:gap-4">
          {PHOTOS.map((p, i) => (
            <motion.div
              key={p.src}
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.5, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative overflow-hidden rounded-2xl shadow-md ${p.span}`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-forest-dark/0 group-hover:bg-forest-dark/15 transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}