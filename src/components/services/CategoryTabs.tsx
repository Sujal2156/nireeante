"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";
import {
  SERVICES,
  CATEGORY_LABEL,
  CATEGORY_ORDER,
  type ServiceCategory,
} from "@/data/services";
import { ServiceCard } from "./ServiceCard";

const TABS: Array<ServiceCategory | "all"> = ["all", ...CATEGORY_ORDER];

const LABEL: Record<(typeof TABS)[number], string> = {
  all: "All",
  ...CATEGORY_LABEL,
};

export function CategoryTabs() {
  const [active, setActive] = useState<(typeof TABS)[number]>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICES.filter((s) => {
      if (active !== "all" && s.category !== active) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.shortDescription.toLowerCase().includes(q) ||
        CATEGORY_LABEL[s.category].toLowerCase().includes(q)
      );
    });
  }, [active, query]);

  return (
    <div>
      <div className="mx-auto max-w-md mb-8">
        <div className="relative">
          <Search
            size={16}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search treatments — e.g. Potli, Facial, Couple…"
            aria-label="Search treatments"
            className="w-full rounded-full border border-forest/15 bg-cream-warm/70 pl-11 pr-10 py-3 text-sm text-forest-dark placeholder:text-ink-muted/70 focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/15 transition"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-ink-muted hover:text-forest-dark transition"
            >
              <X size={15} />
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
        {TABS.map((tab) => {
          const isActive = active === tab;
          return (
            <button
              type="button"
              key={tab}
              onClick={() => setActive(tab)}
              className={`relative rounded-full px-5 py-2.5 text-xs sm:text-sm uppercase tracking-[0.18em] transition-colors ${
                isActive
                  ? "text-cream"
                  : "text-forest hover:text-sage"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="category-pill"
                  className="absolute inset-0 rounded-full bg-forest"
                  transition={{ type: "spring", stiffness: 320, damping: 30 }}
                />
              )}
              <span className="relative z-10">{LABEL[tab]}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {filtered.length > 0 ? (
          <motion.div
            key={`${active}-${query}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-3xl border border-forest/10 bg-cream-warm/60 py-14 px-6 text-center"
          >
            <p className="font-display text-2xl text-forest-dark">
              No treatments match &ldquo;{query.trim()}&rdquo;
            </p>
            <p className="mt-2 text-sm text-ink-muted">
              Try searching for Swedish, Balinese, Potli, Facial, or Couple.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActive("all");
              }}
              className="mt-5 inline-flex items-center rounded-full bg-forest px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-cream hover:bg-forest-dark transition"
            >
              Reset filters
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
