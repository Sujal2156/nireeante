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
      viewBox="0 0 120 50"
      aria-hidden="true"
      className={cn("h-9 w-auto", className)}
    >
      {/* 5 sunburst rays fanning above the X of LUX */}
      <g fill={fill} opacity="0.95">
        <path d="M73 18 L77 2 L81 18 Z" />
        <path d="M77 16 L81 0 L85 16 Z" />
        <path d="M81 15 L85 -1 L89 15 Z" />
        <path d="M85 16 L89 0 L93 16 Z" />
        <path d="M89 18 L93 2 L97 18 Z" />
      </g>
      {/* LUX wordmark - bold serif */}
      <text
        x="0"
        y="40"
        fontFamily="Georgia, 'Cormorant Garamond', serif"
        fontSize="38"
        fontWeight="700"
        letterSpacing="0.02em"
        fill={fill}
        opacity="0.95"
      >
        LUX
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
            "font-display text-xl sm:text-2xl font-semibold tracking-[0.08em]",
            tone === "blush" ? "text-cream" : "text-forest-dark",
          )}
        >
          Lux Spa &amp; Wellness
        </div>
      </div>
    </div>
  );
}