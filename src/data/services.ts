import { formatDuration, formatPriceWithCurrency } from "@/lib/format";

export type ServiceCategory =
  | "spa-therapy"
  | "advance-therapy"
  | "facials"
  | "scrubs-wraps"
  | "express"
  | "packages";

export type ServiceVariant = {
  durationMin: number;
  priceInr: number;
};

export type Service = {
  slug: string;
  name: string;
  category: ServiceCategory;
  durationMin: number;
  priceInr: number;
  variants?: ServiceVariant[];
  shortDescription: string;
  longDescription: string;
  benefits: string[];
  image: string;
  featured?: boolean;
};

export const CATEGORY_ORDER: ServiceCategory[] = [
  "spa-therapy",
  "advance-therapy",
  "facials",
  "scrubs-wraps",
  "express",
  "packages",
];

export const CATEGORY_LABEL: Record<ServiceCategory, string> = {
  "spa-therapy": "Spa Therapy",
  "advance-therapy": "Advance Therapy",
  facials: "Facials",
  "scrubs-wraps": "Scrubs & Wraps",
  express: "Express Therapies",
  packages: "Sojourns & Packages",
};

const UNSPLASH = "https://images.unsplash.com/";
const IMG_SANCTUARY = "/images/about-sanctuary.jpg";
const IMG_MASSAGE =
  UNSPLASH + "photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1600&q=80";
const IMG_BACK =
  UNSPLASH + "photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1600&q=80";
const IMG_STONE =
  UNSPLASH + "photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1600&q=80";
const IMG_DEEP =
  UNSPLASH + "photo-1591343395082-e120087004b4?auto=format&fit=crop&w=1600&q=80";
const IMG_FOOT =
  UNSPLASH + "photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&w=1600&q=80";
const IMG_FACIAL = "/images/services/facial.jpg";
const IMG_SCRUB = "/images/services/scrub-wrap.jpg";
const IMG_AYURVEDA = "/images/services/ayurveda-potli.jpg";
const IMG_THAI = "/images/services/thai-massage.jpg";
const IMG_FOUR_HAND = "/images/services/four-hand.jpg";
const IMG_BAMBOO = "/images/services/bamboo-massage.jpg";
const IMG_HEAD = "/images/services/head-massage.jpg";
const IMG_COUPLE = "/images/services/couple-spa.jpg";

export const SERVICES: Service[] = [
  // ─── SPA THERAPY ──────────────────────────────────────────────────────────
  {
    slug: "swedish-massage",
    name: "Swedish Massage",
    category: "spa-therapy",
    durationMin: 60,
    priceInr: 3000,
    variants: [
      { durationMin: 60, priceInr: 3000 },
      { durationMin: 90, priceInr: 4000 },
    ],
    shortDescription:
      "Relaxing full-body therapy with long gliding strokes, kneading, and rhythmic percussion.",
    longDescription:
      "Swedish massage is a relaxing, full-body technique characterized by long, gliding strokes, kneading, friction, tapping (percussion), and vibration to loosen tight muscles, reduce pain, improve circulation, and promote overall physical and mental relaxation. This foundational Western massage style uses nourishing oil or lotion to facilitate smooth movement over superficial muscle layers.",
    benefits: [
      "Loosens tight muscles and eases aches",
      "Improves blood circulation",
      "Reduces physical and mental stress",
      "Promotes deep full-body relaxation",
      "Ideal introduction to restorative spa therapy",
    ],
    image: IMG_MASSAGE,
    featured: true,
  },
  {
    slug: "sports-therapy",
    name: "Sports Therapy",
    category: "spa-therapy",
    durationMin: 60,
    priceInr: 4000,
    variants: [
      { durationMin: 60, priceInr: 4000 },
      { durationMin: 90, priceInr: 5000 },
    ],
    shortDescription:
      "Targeted deep tissue massage to release chronic tension, knots, and fascia adhesions.",
    longDescription:
      "A deep tissue massage using slow, forceful strokes to penetrate deep into the muscle and connective tissues (fascia) and release chronic tension, knots, and adhesions. Unlike general relaxation massages, Sports Therapy focuses on problem areas such as chronic pain, muscle strain, and back stiffness — breaking up scar tissue and muscle imbalances to restore mobility, flexibility, and circulation.",
    benefits: [
      "Releases chronic muscle knots and adhesions",
      "Targets back stiffness and stubborn tension",
      "Improves joint mobility and flexibility",
      "Supports recovery from physical exertion",
      "Restores healthy circulation and posture",
    ],
    image: IMG_BACK,
  },
  {
    slug: "balinese-therapy",
    name: "Balinese Therapy",
    category: "spa-therapy",
    durationMin: 60,
    priceInr: 4500,
    variants: [
      { durationMin: 60, priceInr: 4500 },
      { durationMin: 90, priceInr: 6000 },
    ],
    shortDescription:
      "Traditional Indonesian ritual uniting deep tissue, acupressure, and fragrant essential oils.",
    longDescription:
      "A traditional Indonesian therapy that combines deep tissue techniques, acupressure, and aromatherapy to promote relaxation and restore balance to body and mind. Using firm kneading, gentle stroking, skin rolling, and focused acupressure with fragrant essential oils, this holistic treatment relieves muscle tension, stimulates blood circulation, and nurtures complete well-being.",
    benefits: [
      "Combines acupressure and deep tissue work",
      "Stimulates healthy blood circulation",
      "Relieves deep muscular fatigue",
      "Calms the mind with aromatic oils",
      "Restores physical and mental balance",
    ],
    image: IMG_DEEP,
    featured: true,
  },
  {
    slug: "aroma-therapy",
    name: "Aroma Therapy",
    category: "spa-therapy",
    durationMin: 60,
    priceInr: 4500,
    variants: [
      { durationMin: 60, priceInr: 4500 },
      { durationMin: 90, priceInr: 6000 },
    ],
    shortDescription:
      "Holistic essential oil therapy supporting emotional calm, stress relief, and comfort.",
    longDescription:
      "Aromatherapy is a holistic practice using natural, fragrant essential oils from botanicals to improve physical and emotional well-being. Through gentle inhalation and topical application, aromatic scent molecules calm the nervous system, soothe aches, ease stress, and uplift mood and emotion.",
    benefits: [
      "Reduces stress and mental fatigue",
      "Uplifts mood and emotional balance",
      "Nourishes skin with natural plant oils",
      "Eases everyday tension and restlessness",
      "Promotes deeper, more restful sleep",
    ],
    image: IMG_MASSAGE,
  },
  {
    slug: "thai-heal",
    name: "Thai Heal",
    category: "spa-therapy",
    durationMin: 60,
    priceInr: 4000,
    variants: [
      { durationMin: 60, priceInr: 4000 },
      { durationMin: 90, priceInr: 5000 },
    ],
    shortDescription:
      "Ancient passive-yoga healing combining acupressure, rhythmic stretching, and energy balance.",
    longDescription:
      "Thai healing is an ancient holistic system viewing body, mind, and spirit as interconnected through energy pathways called 'sen'. Combining acupressure, rhythmic compression, and therapist-guided assisted yoga stretches, Thai Heal unblocks energy lines, improves flexibility, relieves muscular tension, and brings deep mental calm.",
    benefits: [
      "Improves flexibility and range of motion",
      "Releases tension along energy pathways",
      "Assisted passive-yoga stretching",
      "Relieves stiffness without heavy oils",
      "Balances energy and reduces stress",
    ],
    image: IMG_THAI,
  },

  // ─── ADVANCE THERAPY ──────────────────────────────────────────────────────
  {
    slug: "indian-abhyanga",
    name: "Indian Abhyanga",
    category: "advance-therapy",
    durationMin: 60,
    priceInr: 4500,
    variants: [
      { durationMin: 60, priceInr: 4500 },
      { durationMin: 90, priceInr: 6000 },
    ],
    shortDescription:
      "Traditional Ayurvedic warm herbal oil ritual from head to toe stimulating marma points.",
    longDescription:
      "Indian Abhyanga is a traditional Ayurvedic massage using warm herbal oils applied with long, rhythmic strokes from head to toe — including scalp, face, and body. Designed to stimulate vital energy points (marma points) and align with your constitution (dosha), it improves circulation, eases muscle tension, and calms the mind.",
    benefits: [
      "Warm herbal oil nourishment from head to toe",
      "Stimulates vital marma energy points",
      "Improves circulation and lymphatic flow",
      "Deeply calms the nervous system",
      "Supports traditional Ayurvedic balance",
    ],
    image: IMG_AYURVEDA,
    featured: true,
  },
  {
    slug: "aroma-mysore-massage",
    name: "Aroma Mysore Massage",
    category: "advance-therapy",
    durationMin: 90,
    priceInr: 7000,
    shortDescription:
      "90-minute blend of fragrant aromatherapy and Mysore-style spinal, neck, and shoulder work.",
    longDescription:
      "An indulgent 90-minute fusion of aromatherapy and Mysore-style therapeutic bodywork. Combining fragrant essential oils with deep circular movements, upward strokes along the spine, and focused work across the shoulders, neck, and lower back, it releases entrenched tension while encouraging circulation and lymphatic flow.",
    benefits: [
      "Extended 90-minute restorative session",
      "Deep spinal, neck, and shoulder release",
      "Promotes lymphatic drainage and circulation",
      "Sensory relaxation via pure essential oils",
      "Relieves chronic postural tightness",
    ],
    image: IMG_BACK,
  },
  {
    slug: "four-handed-balinese-therapy",
    name: "Four-Handed Balinese Therapy",
    category: "advance-therapy",
    durationMin: 60,
    priceInr: 6500,
    variants: [
      { durationMin: 60, priceInr: 6500 },
      { durationMin: 90, priceInr: 8500 },
    ],
    shortDescription:
      "Synchronized four-handed massage by two therapists working in harmony for profound relief.",
    longDescription:
      "A signature four-handed spa experience where two therapists work simultaneously in synchronized unison or complementary rhythm — mirroring strokes across your upper and lower body. This immersive, deeply relaxing approach feels like two full-body massages at once, delivering unmatched stillness and thorough muscular release.",
    benefits: [
      "Two therapists working in synchronized harmony",
      "Deeply immersive, full-body sensory reset",
      "Twice the coverage for profound tension relief",
      "Accelerates nervous system downshift",
      "Signature luxury experience at Niraante",
    ],
    image: IMG_FOUR_HAND,
  },
  {
    slug: "potli-massage",
    name: "Potli Massage",
    category: "advance-therapy",
    durationMin: 60,
    priceInr: 5000,
    variants: [
      { durationMin: 60, priceInr: 5000 },
      { durationMin: 90, priceInr: 7000 },
    ],
    shortDescription:
      "Ancient Ayurvedic warm herbal poultice therapy for joint pain, soreness, and deep warmth.",
    longDescription:
      "Potli massage is an ancient Indian Ayurvedic therapy using heated bundles (potlis) filled with medicinal herbs and dipped in warm herbal oil. Gently pressed and massaged across the body, the therapeutic heat and botanical extracts relieve muscle tension, ease joint stiffness and inflammation, improve circulation, and induce deep relaxation.",
    benefits: [
      "Soothes joint pain and muscle soreness",
      "Therapeutic herbal warmth eases stiffness",
      "Reduces inflammation and fatigue",
      "Improves local blood circulation",
      "Authentic Ayurvedic healing ritual",
    ],
    image: IMG_AYURVEDA,
    featured: true,
  },
  {
    slug: "bamboo-massage",
    name: "Bamboo Massage",
    category: "advance-therapy",
    durationMin: 60,
    priceInr: 5000,
    variants: [
      { durationMin: 60, priceInr: 5000 },
      { durationMin: 90, priceInr: 7000 },
    ],
    shortDescription:
      "Deep-pressure therapy using smooth, heated bamboo sticks to knead and roll tight muscles.",
    longDescription:
      "Bamboo massage is a deep-pressure therapy that uses heated, smooth bamboo sticks of varying sizes to knead and roll muscles. By delivering sustained warmth and even pressure beyond hand-only techniques, it breaks down stubborn knots, enhances circulation, and leaves tight muscles remarkably supple.",
    benefits: [
      "Sustained deep warmth and rolling pressure",
      "Breaks down stubborn knots effectively",
      "Enhances circulation and muscle recovery",
      "Relieves heavy tension in back and legs",
      "Blends tool precision with classic massage",
    ],
    image: IMG_BAMBOO,
  },
  {
    slug: "hot-stone-therapy",
    name: "Hot Stone Therapy",
    category: "advance-therapy",
    durationMin: 60,
    priceInr: 5500,
    variants: [
      { durationMin: 60, priceInr: 5500 },
      { durationMin: 90, priceInr: 7500 },
    ],
    shortDescription:
      "Smooth heated basalt stones placed along the body and used in soothing strokes to melt stiffness.",
    longDescription:
      "Hot stone therapy uses smooth, heated basalt stones placed on key energy points along the body and swept across muscles in rhythmic massage strokes. Combined with gentle Swedish techniques, the radiating warmth penetrates deeply to dissolve chronic stiffness, ease pain, boost circulation, and quiet the mind.",
    benefits: [
      "Deep radiating warmth melts muscle stiffness",
      "Eases chronic tension and stress",
      "Boosts circulation across tight tissues",
      "Induces serene mental calm",
      "Combines heated basalt placement and strokes",
    ],
    image: IMG_STONE,
  },

  // ─── FACIALS ──────────────────────────────────────────────────────────────
  {
    slug: "niraante-glow-facial",
    name: "Niraante Glow Facial",
    category: "facials",
    durationMin: 60,
    priceInr: 3000,
    shortDescription:
      "Signature soothing botanical facial to rebalance, nourish, and restore luminous comfort.",
    longDescription:
      "Delicate skin deserves pure, unhurried care. Our signature Niraante Glow Facial envelops the skin in a pampering blend of botanical extracts that work deeply to rebalance, nourish, and restore natural skin defenses — leaving your complexion supple, translucent, and radiant.",
    benefits: [
      "Restores natural skin suppleness and glow",
      "Botanical extracts calm delicate skin",
      "Deeply hydrates and rebalances tone",
      "Supports natural skin barrier comfort",
      "Gentle, soothing 60-minute facial ritual",
    ],
    image: IMG_FACIAL,
    featured: true,
  },
  {
    slug: "whitening-facial",
    name: "Whitening Facial",
    category: "facials",
    durationMin: 60,
    priceInr: 3000,
    shortDescription:
      "Brightening facial crafted to restore luminosity, even tone, and protect against dullness.",
    longDescription:
      "This luxurious, targeted facial restores the skin's natural brightness and luminosity while helping protect against hyperpigmentation and uneven tone. After treatment, your skin reveals a refreshed, visibly brighter, and youthful radiance.",
    benefits: [
      "Restores skin brightness and clarity",
      "Helps reduce appearance of hyperpigmentation",
      "Leaves a smooth, luminous finish",
      "Refreshes dull, sun-stressed skin",
      "Promotes an even, youthful radiance",
    ],
    image: IMG_FACIAL,
  },
  {
    slug: "revitalising-facial",
    name: "Revitalising Facial",
    category: "facials",
    durationMin: 60,
    priceInr: 3000,
    shortDescription:
      "Nourishing skin booster that refreshes tired skin, softens fatigue lines, and restores vitality.",
    longDescription:
      "A relaxing yet effective skin booster designed to deeply nourish and refresh tired, stressed skin. It helps smooth visible signs of fatigue and early stress lines, leaving your complexion looking energized, rested, and noticeably brighter.",
    benefits: [
      "Deeply nourishes tired, stressed skin",
      "Softens signs of fatigue and stress lines",
      "Boosts skin vitality and hydration",
      "Leaves a brighter, energized complexion",
      "Calming facial massage included",
    ],
    image: IMG_FACIAL,
  },

  // ─── SCRUBS & WRAPS ───────────────────────────────────────────────────────
  {
    slug: "exotic-whitening-scrub",
    name: "Exotic Whitening Scrub",
    category: "scrubs-wraps",
    durationMin: 30,
    priceInr: 2500,
    shortDescription:
      "Mineral salt and tropical fruit extract body polish for silky-smooth, brightened skin.",
    longDescription:
      "Gently polishes away impurities, dead skin cells, and dullness. As natural mineral salts dissolve, repairing tropical fruit extracts absorb into the skin, leaving your body remarkably smooth to the touch and visibly brightened.",
    benefits: [
      "Gently exfoliates dull surface skin",
      "Nourishes with tropical fruit extracts",
      "Removes everyday impurities and buildup",
      "Leaves skin silky-smooth and bright",
      "Quick 30-minute skin refresh",
    ],
    image: IMG_SCRUB,
  },
  {
    slug: "anti-oxidant-scrub",
    name: "Anti Oxidant Scrub",
    category: "scrubs-wraps",
    durationMin: 30,
    priceInr: 2500,
    shortDescription:
      "Protective antioxidant body exfoliation defending skin from UV stress and pollution.",
    longDescription:
      "An invigorating 30-minute exfoliating ritual formulated to protect and restore skin exposed to harsh UV radiation and urban environmental pollution, leaving your skin clean, soft, and revitalized.",
    benefits: [
      "Helps counter UV and pollution stress",
      "Polishes and refreshes skin texture",
      "Promotes healthy surface renewal",
      "Leaves skin feeling clean and soft",
      "Pairs effortlessly with any massage",
    ],
    image: IMG_SCRUB,
  },
  {
    slug: "soothing-whitening-wrap",
    name: "Soothing Whitening Wrap",
    category: "scrubs-wraps",
    durationMin: 30,
    priceInr: 2500,
    shortDescription:
      "Calming body wrap that draws out impurities, evens complexion, and rejuvenates skin.",
    longDescription:
      "A soothing full-body wrap designed to draw out deep impurities, calm sensitive skin, improve complexion clarity, and leave your skin feeling supple and rejuvenated.",
    benefits: [
      "Draws out impurities gently",
      "Calms and conditions the skin",
      "Helps brighten overall complexion",
      "Supports deep skin rejuvenation",
      "Restorative 30-minute body wrap",
    ],
    image: IMG_SCRUB,
  },
  {
    slug: "detoxifying-wraps",
    name: "Detoxifying Wraps",
    category: "scrubs-wraps",
    durationMin: 30,
    priceInr: 2500,
    shortDescription:
      "Purifying body wrap that boosts circulation and provides a deeply calming de-stress release.",
    longDescription:
      "A purifying 30-minute body wrap focused on detoxification, improved peripheral circulation, and a soothing full-body de-stress release.",
    benefits: [
      "Supports natural skin detoxification",
      "Improves surface blood circulation",
      "Calms nervous tension and fatigue",
      "Leaves skin refreshed and toned",
      "Ideal add-on before or after massage",
    ],
    image: IMG_SCRUB,
  },

  // ─── EXPRESS THERAPIES ────────────────────────────────────────────────────
  {
    slug: "indian-head-massage",
    name: "Indian Head Massage",
    category: "express",
    durationMin: 30,
    priceInr: 1600,
    shortDescription:
      "Focused scalp, neck, and shoulder therapy (with or without oil) to clear stress and tension.",
    longDescription:
      "A therapeutic technique targeting the scalp, neck, and shoulders to relieve stress, tension, and mental fatigue by stimulating nerve endings and circulation. Using circular motions and targeted acupressure — performed with or without conditioning oils — it promotes clarity, relaxation, and scalp nourishment.",
    benefits: [
      "Relieves scalp, neck, and shoulder tension",
      "Eases stress headaches and eye strain",
      "Stimulates scalp circulation",
      "Available with or without warm hair oil",
      "Refreshing 30-minute express session",
    ],
    image: IMG_HEAD,
  },
  {
    slug: "oriental-back-massage",
    name: "Oriental Back Massage",
    category: "express",
    durationMin: 30,
    priceInr: 1900,
    shortDescription:
      "Concentrated back, neck, and shoulder therapy using deep tissue, acupressure, and stretching.",
    longDescription:
      "Designed specifically for upper and lower back relief, Oriental Back Massage blends deep tissue techniques, acupressure, stretching, kneading, and rhythmic tapping along the body's energy pathways to release muscle stiffness, headaches, and desk-related fatigue.",
    benefits: [
      "Targets stubborn upper and lower back stiffness",
      "Combines acupressure and deep kneading",
      "Helps relieve tension headaches",
      "Improves spinal comfort and mobility",
      "Ideal 30-minute recovery between commitments",
    ],
    image: IMG_BACK,
  },
  {
    slug: "leg-fatigue-reliever",
    name: "Leg Fatigue Reliever",
    category: "express",
    durationMin: 30,
    priceInr: 1900,
    shortDescription:
      "Restorative lower-leg and foot therapy to soothe heaviness, soreness, and tired muscles.",
    longDescription:
      "A focused 30-minute therapy tailored to alleviate tiredness, heaviness, and soreness in the calves, ankles, and feet. Through rhythmic circulation-boosting strokes, acupressure, and gentle stretching, it restores lightness and comfort to overworked legs.",
    benefits: [
      "Eases heaviness and soreness in tired legs",
      "Stimulates lower-limb blood circulation",
      "Soothes tight calves and aching feet",
      "Ideal after long standing, walking, or workouts",
      "Leaves legs feeling noticeably lighter",
    ],
    image: IMG_FOOT,
  },
  {
    slug: "travel-energizer",
    name: "Travel Energizer",
    category: "express",
    durationMin: 30,
    priceInr: 1900,
    shortDescription:
      "Revitalizing back and foot massage combo designed to melt away travel stiffness and fatigue.",
    longDescription:
      "A restorative 30-minute express massage combining focused back and foot therapies to release travel-related tension, stiffness from long flights or highway drives, and overall fatigue — helping you feel grounded and re-energized.",
    benefits: [
      "Dual focus on tired back and feet",
      "Relieves stiffness from long travel",
      "Restores circulation and energy",
      "Eases lower-back and ankle tightness",
      "Fast 30-minute reset on arrival",
    ],
    image: IMG_DEEP,
  },

  // ─── SOJOURNS & PACKAGES ──────────────────────────────────────────────────
  {
    slug: "deep-sleep",
    name: "Deep Sleep Sojourn",
    category: "packages",
    durationMin: 120,
    priceInr: 6000,
    shortDescription:
      "2-hour restorative journey: 60m Deep Tissue Massage, 30m Head Massage & 30m Fatigue Reliever.",
    longDescription:
      "A complete 120-minute sleep-inducing ritual combining a 60-minute Deep Tissue Massage to unlock muscular tension, a 30-minute Indian Head Massage to quiet racing thoughts, and a 30-minute Leg Fatigue Reliever for total head-to-toe stillness.",
    benefits: [
      "60 mins Deep Tissue Massage included",
      "30 mins Head Massage included",
      "30 mins Leg Fatigue Reliever included",
      "Complete 2-hour nervous system reset",
      "Designed for deep, restorative sleep",
    ],
    image: IMG_SANCTUARY,
  },
  {
    slug: "replenish",
    name: "Replenish Sojourn",
    category: "packages",
    durationMin: 120,
    priceInr: 7700,
    shortDescription:
      "2-hour sensory renewal: 60m Aroma Therapy, 30m Floral Mist Body Polisher & 30m Fatigue Reliever.",
    longDescription:
      "A rejuvenating 120-minute sanctuary experience pairing 60 minutes of holistic Aroma Therapy with a 30-minute Floral Mist Body Polisher and a 30-minute Leg Fatigue Reliever — leaving both skin and muscles deeply nourished.",
    benefits: [
      "60 mins Aroma Therapy included",
      "30 mins Floral Mist Body Polisher included",
      "30 mins Leg Fatigue Reliever included",
      "Silky, polished skin and calm muscles",
      "Balanced 2-hour full-body indulgence",
    ],
    image: IMG_FOOT,
  },
  {
    slug: "oriental-blend",
    name: "Oriental Blend Sojourn",
    category: "packages",
    durationMin: 150,
    priceInr: 9000,
    shortDescription:
      "2.5-hour ultimate ritual: 60m Signature Therapy, 30m Anti Oxidant Scrub & 60m Revitalising Facial.",
    longDescription:
      "Our longest 150-minute curated sojourn uniting a 60-minute Signature Therapy, a 30-minute Anti Oxidant Scrub to renew the skin, and a 60-minute Revitalising Facial — a complete head-to-toe wellness retreat in a single visit.",
    benefits: [
      "60 mins Signature Therapy included",
      "30 mins Anti Oxidant Scrub included",
      "60 mins Revitalising Facial included",
      "Full 2.5-hour body & facial transformation",
      "Ideal for special occasions or deep renewal",
    ],
    image: IMG_FACIAL,
  },
  {
    slug: "couple-package",
    name: "Couple Package",
    category: "packages",
    durationMin: 120,
    priceInr: 12000,
    shortDescription:
      "Private couple therapy: 60m Signature Therapy, 30m Scrub, 15m Steam & 15m Shower.",
    longDescription:
      "Share an unhurried luxury escape together. Our 120-minute Couple Therapy package includes a 60-minute Signature Therapy for two, a 30-minute exfoliating Scrub, a 15-minute relaxing Steam session, and a 15-minute private Shower.",
    benefits: [
      "60-Minute Signature Therapy for two",
      "30-Minute Body Scrub included",
      "15-Minute Steam & 15-Minute Shower",
      "Serene shared luxury suite experience",
      "Perfect for anniversaries and celebrations",
    ],
    image: IMG_COUPLE,
    featured: true,
  },
  {
    slug: "individual-package",
    name: "Individual Package",
    category: "packages",
    durationMin: 90,
    priceInr: 6000,
    shortDescription:
      "Complete solo retreat: 60m Signature Therapy, 15m Steam & 15m Shower.",
    longDescription:
      "A thoughtfully paced 90-minute solo wellness ritual featuring a 60-minute Signature Therapy followed by a 15-minute detoxifying Steam session and a refreshing 15-minute Shower — everything you need to relax, refresh, and rejuvenate.",
    benefits: [
      "60-Minute Signature Therapy included",
      "15-Minute Steam session included",
      "15-Minute private Shower included",
      "Complete 90-minute personal retreat",
      "Ideal for total mind-body refreshment",
    ],
    image: IMG_SANCTUARY,
  },
];

export function getServiceVariants(service: Service): ServiceVariant[] {
  if (service.variants && service.variants.length > 0) {
    return service.variants;
  }
  return [{ durationMin: service.durationMin, priceInr: service.priceInr }];
}

export function resolveServiceOption(
  service: Service,
  durationMin?: number,
): ServiceVariant {
  const variants = getServiceVariants(service);
  if (durationMin !== undefined) {
    const match = variants.find((v) => v.durationMin === durationMin);
    if (match) return match;
  }
  return variants[0];
}

export function formatServiceDurations(service: Service): string {
  const variants = getServiceVariants(service);
  if (variants.length <= 1) return formatDuration(service.durationMin);
  return variants.map((v) => `${v.durationMin}`).join(" / ") + " min";
}

export function formatServicePriceRange(service: Service): string {
  const variants = getServiceVariants(service);
  if (variants.length <= 1) return formatPriceWithCurrency(service.priceInr);
  const prices = variants.map((v) => formatPriceWithCurrency(v.priceInr));
  return `${prices[0]} – ${prices[prices.length - 1]}`;
}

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
