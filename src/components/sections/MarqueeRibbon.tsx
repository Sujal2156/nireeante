import Link from "next/link";

const ITEMS = [
  "Swedish Massage",
  "Balinese Therapy",
  "Thai Heal",
  "Indian Abhyanga",
  "Potli Massage",
  "Hot Stone Therapy",
  "Niraante Glow Facial",
  "Couple Suites",
];

export function MarqueeRibbon() {
  return (
    <div className="bg-forest-dark text-cream/75 border-y border-gold/20 overflow-hidden py-3.5 group select-none">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((dup) => (
          <div
            key={dup}
            aria-hidden={dup === 1}
            className="flex shrink-0 items-center gap-8 pr-8"
          >
            {ITEMS.map((label) => (
              <Link
                key={`${dup}-${label}`}
                href="/services"
                tabIndex={dup === 1 ? -1 : undefined}
                className="inline-flex items-center gap-8 text-[11px] uppercase tracking-[0.32em] hover:text-blush transition-colors whitespace-nowrap"
              >
                <span>{label}</span>
                <span className="h-1 w-1 rounded-full bg-gold/70" aria-hidden="true" />
              </Link>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
