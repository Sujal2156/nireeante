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
    name: read("NEXT_PUBLIC_BUSINESS_NAME", "Niraante Wellness"),
    address: read(
      "NEXT_PUBLIC_BUSINESS_ADDRESS",
      "Radhe Upavan Resort, Jashoda Mehmdabad Highway, Hathijan, Ahmedabad - 382445, Gujarat"
    ),
    mapUrl: read(
      "NEXT_PUBLIC_BUSINESS_MAP_URL",
      "https://maps.app.goo.gl/fdSNM8umPnzdHTBH6"
    ),
    lat: readNumber("NEXT_PUBLIC_BUSINESS_LAT", 22.941),
    lng: readNumber("NEXT_PUBLIC_BUSINESS_LNG", 72.648),
    phone: read("NEXT_PUBLIC_BUSINESS_PHONE", "+919227123366"),
    email: read("NEXT_PUBLIC_BUSINESS_EMAIL", "hello@niraantewellness.in"),
    whatsapp: read("NEXT_PUBLIC_BUSINESS_WHATSAPP", "919227123366"),
    instagram: read(
      "NEXT_PUBLIC_INSTAGRAM_URL",
      "https://www.instagram.com/niraante_ahmedabad/"
    ),
  },
  hours: {
    weekday: read("NEXT_PUBLIC_HOURS_WEEKDAY", "10:00-20:30"),
    saturday: read("NEXT_PUBLIC_HOURS_SATURDAY", "10:00-20:30"),
    sunday: read("NEXT_PUBLIC_HOURS_SUNDAY", "10:00-20:30"),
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