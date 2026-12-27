"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

export function LogoMark({
  className,
  tone = "blush",
}: {
  className?: string;
  tone?: "blush" | "forest";
}) {
  const fill = tone === "blush" ? "#E8C9C3" : "#2E3D33";
  return (
    <svg
      viewBox="0 0 180 50"
      aria-hidden="true"
      className={cn("h-9 w-auto", className)}
    >
      {/* 3-petal lotus accent above NIRAANTE */}
      <g fill={fill} opacity="0.95">
        <path d="M16 14 C18 7 18 3 16 0 C14 3 14 7 16 14 Z" />
        <path d="M15 15 C11 10 8 7 4 6 C7 10 10 13 15 15 Z" />
        <path d="M17 15 C21 10 24 7 28 6 C25 10 22 13 17 15 Z" />
      </g>
      {/* NIRAANTE wordmark - bold serif */}
      <text
        x="0"
        y="40"
        fontFamily="Georgia, 'Cormorant Garamond', serif"
        fontSize="26"
        fontWeight="700"
        letterSpacing="0.12em"
        fill={fill}
        opacity="0.95"
      >
        NIRAANTE
      </text>
    </svg>
  );
}

export function LogoWordmark({
  className,
  tone = "blush",
}: {
  className?: string;
  tone?: "blush" | "forest";
}) {
  return (
    <div className={cn("flex flex-col items-start gap-0.5", className)}>
      <LogoMark tone={tone} />
      <div className="leading-none">
        <div
          className={cn(
            "font-display text-sm sm:text-base font-medium tracking-[0.22em] uppercase",
            tone === "blush" ? "text-cream/90" : "text-forest-dark",
          )}
        >
          Wellness &amp; Spa · Ahmedabad
        </div>
      </div>
    </div>
  );
}

export function BrandHomeLink({
  className,
  tone = "blush",
  onNavigate,
}: {
  className?: string;
  tone?: "blush" | "forest";
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <Link
      href="/"
      prefetch={false}
      aria-label="Niraante Wellness — Home"
      className={cn("inline-block", className)}
      onClick={(e) => {
        onNavigate?.();
        if (pathname === "/") {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }}
    >
      <LogoWordmark tone={tone} />
    </Link>
  );
}
