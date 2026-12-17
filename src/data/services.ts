export type ServiceCategory = "massage" | "therapy";

export type Service = {
  slug: string;
  name: string;
  category: ServiceCategory;
  durationMin: number;
  priceInr: number;
  shortDescription: string;
  longDescription: string;
  benefits: string[];
  image: string;
  featured?: boolean;
};

export const CATEGORY_LABEL: Record<ServiceCategory, string> = {
  massage: "Massage",
  therapy: "Therapy",
};

const UNSPLASH = "https://images.unsplash.com/";

export const SERVICES: Service[] = [
  // ─── MASSAGE ─────────────────────────────────────────────────────────────
  {
    slug: "dry-massage",
    name: "Dry Massage",
    category: "massage",
    durationMin: 45,
    priceInr: 999,
    shortDescription:
      "Traditional hands-on therapy without oils — focused pressure to release deep tension.",
    longDescription:
      "Our signature dry massage uses rhythmic compression, acupressure, and deep kneading techniques performed entirely without oils. Ideal for those who prefer a grounded, therapeutic experience that targets muscular tension directly through clothing or a light towel. Professional North-East therapists apply precise pressure to release knots, improve circulation, and restore mobility.",
    benefits: [
      "Relieves deep muscle tension",
      "Improves blood circulation",
      "No oil — convenient for busy schedules",
      "Enhances range of motion",
      "Reduces stress and fatigue",
    ],
    image:
      UNSPLASH +
      "photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1600&q=80",
    featured: true,
  },
  {
    slug: "aroma-oil-massage",
    name: "Aroma Oil Massage",
    category: "massage",
    durationMin: 60,
    priceInr: 1199,
    shortDescription:
      "Luxurious full-body massage with premium essential oils — tailored to your mood and needs.",
    longDescription:
      "A deeply sensory experience blending therapeutic touch with pure essential oils chosen for your intention — lavender for calm, eucalyptus for clarity, rose for nourishment, or a custom blend. Our Professional North-East therapists use long, flowing Swedish strokes combined with gentle kneading to melt tension while the aromatics work on the nervous system. Warm towels and a calming atmosphere complete the ritual.",
    benefits: [
      "Calms the nervous system",
      "Deeply nourishes and hydrates skin",
      "Balances mood and emotions",
      "Improves sleep quality",
      "Leaves skin silky-soft",
    ],
    image:
      UNSPLASH +
      "photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1600&q=80",
    featured: true,
  },
  {
    slug: "russian-massage",
    name: "Russian Massage",
    category: "massage",
    durationMin: 60,
    priceInr: 1399,
    shortDescription:
      "Vigorous, energising technique combining kneading, percussion, and vibration for athletic recovery.",
    longDescription:
      "Originating from Soviet sports medicine, Russian massage uses a dynamic blend of deep kneading, rhythmic percussion (tapotement), and vibration to stimulate circulation and awaken dormant muscle fibres. Perfect for active lifestyles, post-travel stiffness, or anyone needing an invigorating reset. Our Professional North-East therapists adjust intensity to your comfort — from firm athletic to moderate therapeutic.",
    benefits: [
      "Boosts circulation and lymphatic flow",
      "Reduces muscle soreness and fatigue",
      "Increases energy and alertness",
      "Improves flexibility and range of motion",
      "Accelerates recovery from physical exertion",
    ],
    image:
      UNSPLASH +
      "photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1600&q=80",
    featured: true,
  },
  {
    slug: "deep-tissue-massage",
    name: "Deep Tissue Massage",
    category: "massage",
    durationMin: 60,
    priceInr: 1399,
    shortDescription:
      "Slow, sustained pressure targeting chronic tension in deeper muscle layers and fascia.",
    longDescription:
      "For persistent knots, postural strain, and long-held tension, deep tissue works beneath the surface. Our Professional North-East therapists use deliberate, slow strokes and focused elbow/forearm pressure to release adhesions in the fascia and deeper musculature. Breath-guided and paced to your tolerance — therapeutic intensity, never gratuitous force.",
    benefits: [
      "Releases chronic muscle knots and adhesions",
      "Improves posture and alignment",
      "Relieves lower back, neck, and shoulder pain",
      "Restricts restricted movement",
      "Supports injury recovery",
    ],
    image:
      UNSPLASH +
      "photo-1591343395082-e120087004b4?auto=format&fit=crop&w=1600&q=80",
    featured: true,
  },
  // ─── THERAPY ──────────────────────────────────────────────────────────────
  {
    slug: "massage-gun-therapy",
    name: "Massage Gun Therapy",
    category: "therapy",
    durationMin: 45,
    priceInr: 1399,
    shortDescription:
      "Percussive therapy device applied by skilled hands — rapid relief for tight, overworked muscles.",
    longDescription:
      "A modern percussive therapy session where our Professional North-East therapists use professional-grade massage guns with precision attachments to target specific muscle groups. The rapid percussive strokes penetrate deeply to break up adhesions, flush metabolic waste, and reset neuromuscular tone. Ideal for gym-goers, desk workers, and anyone with stubborn localised tension.",
    benefits: [
      "Rapid release of localised tension",
      "Improves muscle recovery speed",
      "Reduces DOMS (delayed onset muscle soreness)",
      "Increases blood flow to targeted areas",
      "Non-invasive and time-efficient",
    ],
    image:
      UNSPLASH +
      "photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1600&q=80",
    featured: true,
  },
  {
    slug: "cream-scrub-gel-therapy",
    name: "Cream · Scrub · Gel Therapy",
    category: "therapy",
    durationMin: 60,
    priceInr: 1499,
    shortDescription:
      "Three-phase luxury ritual — exfoliating scrub, nourishing cream massage, and cooling gel finish.",
    longDescription:
      "Our most indulgent signature therapy unfolds in three stages: (1) A gentle but effective body scrub polishes away dull, dead skin using natural granules and botanical oils. (2) A rich, warm cream massage follows — long, enveloping strokes that deeply hydrate and condition. (3) A cooling, aloe-rich gel is smoothed over the body to seal in moisture, soothe, and leave a luminous, non-sticky finish. Performed by Professional North-East therapists in a warm, private suite.",
    benefits: [
      "Complete skin renewal and polish",
      "Deep hydration and barrier repair",
      "Improves skin texture and tone",
      "Cooling, soothing finish — no greasy residue",
      "Full-body sensory journey",
    ],
    image:
      UNSPLASH +
      "photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1600&q=80",
    featured: true,
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getServicesByCategory(category: ServiceCategory): Service[] {
  return SERVICES.filter((s) => s.category === category);
}

export function getFeaturedServices(): Service[] {
  return SERVICES.filter((s) => s.featured);
}

export function getRelatedServices(slug: string, limit = 3): Service[] {
  const target = getServiceBySlug(slug);
  if (!target) return [];
  return SERVICES.filter(
    (s) => s.category === target.category && s.slug !== slug,
  ).slice(0, limit);
}