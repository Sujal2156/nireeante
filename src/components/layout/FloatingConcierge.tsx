"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Calendar, MessageCircle } from "lucide-react";
import { env } from "@/lib/env";

export function FloatingConcierge() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  const hiddenRoute = pathname.startsWith("/book") || pathname.startsWith("/contact");

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return (
    <AnimatePresence>
      {visible && !hiddenRoute && (
        <motion.div
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.96 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-5 right-5 z-20 flex items-center gap-1.5 rounded-full border border-blush/25 bg-forest-dark/90 backdrop-blur-md p-1.5 shadow-2xl"
          role="region"
          aria-label="Quick concierge actions"
        >
          {env.notify.whatsappEnabled && (
            <a
              href={`https://wa.me/${env.business.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-cream/90 hover:bg-cream/10 hover:text-blush transition-colors"
              aria-label="Chat on WhatsApp"
            >
              <MessageCircle size={15} className="text-blush" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
          )}
          <Link
            href="/book"
            prefetch={false}
            className="inline-flex items-center gap-2 rounded-full bg-blush px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-forest-dark hover:bg-blush-soft transition-colors"
          >
            <Calendar size={14} />
            <span>Book</span>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
