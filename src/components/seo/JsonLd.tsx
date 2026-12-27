import { env } from "@/lib/env";
import { CATEGORY_LABEL, getServiceVariants, type Service } from "@/data/services";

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
      "Luxury wellness and spa center at Radhe Upavan Resort, Hathijan, Ahmedabad, Gujarat — offering signature massages, therapies, and body treatments.",
    url: env.siteUrl,
    telephone: env.business.phone,
    email: env.business.email,
    image: "https://images.pexels.com/photos/1926811/pexels-photo-1926811.jpeg?auto=compress&cs=tinysrgb&w=1600",
    priceRange: "₹1,600–₹12,000",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Radhe Upavan Resort, Jashoda Mehmdabad Highway, Hathijan",
      addressLocality: "Ahmedabad",
      addressRegion: "Gujarat",
      postalCode: "382445",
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
  const variants = getServiceVariants(service);
  const lowPrice = Math.min(...variants.map((v) => v.priceInr));
  const highPrice = Math.max(...variants.map((v) => v.priceInr));
  const offers =
    variants.length > 1
      ? {
          "@type": "AggregateOffer",
          lowPrice,
          highPrice,
          offerCount: variants.length,
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          url: `${env.siteUrl}/services/${service.slug}`,
        }
      : {
          "@type": "Offer",
          price: service.priceInr,
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          url: `${env.siteUrl}/services/${service.slug}`,
        };

  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.longDescription,
    image: service.image,
    category: CATEGORY_LABEL[service.category],
    provider: { "@id": `${env.siteUrl}#business` },
    areaServed: { "@type": "City", name: "Ahmedabad" },
    offers,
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