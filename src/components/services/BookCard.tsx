"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { getServiceVariants, type Service } from "@/data/services";
import { Button } from "@/components/ui/Button";
import { formatDuration, formatPriceWithCurrency } from "@/lib/format";
import { cn } from "@/lib/cn";

const EASE = [0.22, 1, 0.36, 1] as const;

export function BookCard({ service }: { service: Service }) {
  const reduced = useReducedMotion();
  const variants = getServiceVariants(service);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const active = variants[selectedIdx] ?? variants[0];

  const bookHref =
    variants.length > 1
      ? `/book?service=${service.slug}&duration=${active.durationMin}`
      : `/book?service=${service.slug}`;

  return (
    <motion.aside
      initial={
        reduced
          ? { opacity: 0 }
          : { opacity: 0, x: 24, y: 16 }
      }
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.45, delay: 0.15, ease: EASE }}
      className="rounded-3xl bg-forest text-cream p-8 lg:sticky lg:top-28 shadow-xl"
    >
      <p className="text-xs uppercase tracking-[0.25em] text-blush">
        Ready when you are
      </p>
      <h3 className="mt-3 font-display text-3xl">Book this treatment</h3>

      {variants.length > 1 && (
        <div className="mt-5 grid grid-cols-2 gap-2">
          {variants.map((v, i) => (
            <button
              key={v.durationMin}
              type="button"
              onClick={() => setSelectedIdx(i)}
              className={cn(
                "rounded-xl border px-3 py-2 text-xs font-medium transition",
                i === selectedIdx
                  ? "border-blush bg-blush text-forest-dark"
                  : "border-cream/20 text-cream/85 hover:border-cream/40",
              )}
            >
              {formatDuration(v.durationMin)} · {formatPriceWithCurrency(v.priceInr)}
            </button>
          ))}
        </div>
      )}

      <div className="mt-5 flex items-baseline justify-between border-y border-cream/10 py-4">
        <span className="text-cream/70 text-sm">Duration</span>
        <span className="font-semibold">
          {formatDuration(active.durationMin)}
        </span>
      </div>
      <div className="flex items-baseline justify-between border-b border-cream/10 py-4">
        <span className="text-cream/70 text-sm">Price</span>
        <span className="font-display text-2xl text-blush">
          {formatPriceWithCurrency(active.priceInr)}
        </span>
      </div>

      <Button
        href={bookHref}
        variant="secondary"
        size="lg"
        className="w-full mt-6"
      >
        Continue to booking <ArrowRight size={16} />
      </Button>
      <p className="mt-4 text-xs text-cream/60 text-center">
        Booking is free — we&apos;ll confirm by WhatsApp.
        <br />
        <strong>Appointment required before visiting.</strong>
      </p>
    </motion.aside>
  );
}
