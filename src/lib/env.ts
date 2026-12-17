function read(key: string, fallback?: string): string {
  const value = process.env[key];
  if (value === undefined || value === "") {
    if (fallback !== undefined) return fallback;
    if (typeof window === "undefined") {
      throw new Error(`Missing required env var: ${key}`);
    }
    return "";
  }
  return value;
}

function readBool(key: string, fallback = false): boolean {
  const v = process.env[key];
  if (v === undefined || v === "") return fallback;
  return v === "true" || v === "1";
}

function readNumber(key: string, fallback: number): number {
  const v = process.env[key];
  if (!v) return fallback;
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

const siteUrl = read("NEXT_PUBLIC_SITE_URL", "") || read("CF_PAGES_URL", "") || "http://localhost:3000";

export const env = {
  siteUrl,
  hasPublicSiteUrl: !siteUrl.includes("localhost"),
  business: {
    name: read("NEXT_PUBLIC_BUSINESS_NAME", "Lux Spa & Wellness"),
    address: read(
      "NEXT_PUBLIC_BUSINESS_ADDRESS",
      "4 Plus Complex, Shop No. 107, Opp. Poojara Telecom, Sardar Nagar Main Road, Astron Chowk, Rajkot, Gujarat, India"
    ),
    lat: readNumber("NEXT_PUBLIC_BUSINESS_LAT", 22.2916),
    lng: readNumber("NEXT_PUBLIC_BUSINESS_LNG", 70.7932),
    phone: read("NEXT_PUBLIC_BUSINESS_PHONE", "+918347125596"),
    email: read("NEXT_PUBLIC_BUSINESS_EMAIL", "hello@luxspawellness.in"),
    whatsapp: read("NEXT_PUBLIC_BUSINESS_WHATSAPP", "918347125596"),
    instagram: read(
      "NEXT_PUBLIC_INSTAGRAM_URL",
      ""
    ),
  },
  hours: {
    weekday: read("NEXT_PUBLIC_HOURS_WEEKDAY", "11:30-20:30"),
    saturday: read("NEXT_PUBLIC_HOURS_SATURDAY", "11:30-20:30"),
    sunday: read("NEXT_PUBLIC_HOURS_SUNDAY", "11:30-20:30"),
  },
  currency: read("NEXT_PUBLIC_CURRENCY", "INR"),
  notify: {
    emailEnabled: readBool("NEXT_PUBLIC_NOTIFY_EMAIL_ENABLED", false),
    whatsappEnabled: readBool("NEXT_PUBLIC_NOTIFY_WHATSAPP_ENABLED", true),
  },
  emailjs: {
    serviceId: read("NEXT_PUBLIC_EMAILJS_SERVICE_ID", ""),
    templateId: read("NEXT_PUBLIC_EMAILJS_TEMPLATE_ID", ""),
    publicKey: read("NEXT_PUBLIC_EMAILJS_PUBLIC_KEY", ""),
  },
};

export type Env = typeof env;