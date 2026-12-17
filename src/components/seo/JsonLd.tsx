import { env } from "@/lib/env";
import type { Service } from "@/data/services";
import { CATEGORY_LABEL } from "@/data/services";

function parseHours(range: string): { opens: string; closes: string } | null {
  const [opens, closes] = range.split("-");
  if (!opens || !closes) return null;
  return { opens: opens.trim(), closes: closes.trim() };
}

function jsonLd(data: unknown) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function LocalBusinessJsonLd() {
  const weekday = parseHours(env.hours.weekday);
  const sat = parseHours(env.hours.saturday);
  const sun = parseHours(env.hours.sunday);

  const data = {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    "@id": `${env.siteUrl}#business`,
    name: env.business.name,
    description:
      "Luxury day spa offering massages, therapies, and body treatments by professional North-East therapists in Astron Chowk, Rajkot, Gujarat.",
    url: env.siteUrl,
    telephone: env.business.phone,
    email: env.business.email,
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    priceRange: "₹999–₹1,499",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "4 Plus Complex, Shop No. 107, Opp. Poojara Telecom, Sardar Nagar Main Road, Astron Chowk",
      addressLocality: "Rajkot",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: env.business.lat,
      longitude: env.business.lng,
    },
    sameAs: env.business.instagram ? [env.business.instagram] : [],
    openingHoursSpecification: [
      weekday && {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
        ],
        opens: weekday.opens,
        closes: weekday.closes,
      },
      sat && {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: sat.opens,
        closes: sat.closes,
      },
      sun && {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: sun.opens,
        closes: sun.closes,
      },
    ].filter(Boolean),
  };

  return jsonLd(data);
}

export function ServiceJsonLd({ service }: { service: Service }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.longDescription,
    image: service.image,
    category: CATEGORY_LABEL[service.category],
    provider: { "@id": `${env.siteUrl}#business` },
    areaServed: { "@type": "City", name: "Rajkot" },
    offers: {
      "@type": "Offer",
      price: service.priceInr,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      url: `${env.siteUrl}/services/${service.slug}`,
    },
  };
  return jsonLd(data);
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${env.siteUrl}${it.url}`,
    })),
  };
  return jsonLd(data);
}

export function FaqJsonLd({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.question,
      acceptedAnswer: { "@type": "Answer", text: it.answer },
    })),
  };
  return jsonLd(data);
}