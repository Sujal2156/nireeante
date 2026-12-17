import Link from "next/link";
import { Instagram, Phone, Mail, MapPin, Clock } from "lucide-react";
import { LogoWordmark } from "./LogoMark";
import { env } from "@/lib/env";

export function Footer() {
  const year = new Date().getFullYear();
  const instagramUrl = env.business.instagram || "#";
  const showInstagram = Boolean(env.business.instagram);

  return (
    <footer className="bg-forest-dark text-cream/80">
      <div className="luxe-divider opacity-50" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <LogoWordmark tone="blush" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream/70">
            A luxury wellness sanctuary in the heart of Astron Chowk, Rajkot —
            where professional North-East therapists deliver personalised care
            in a calm, beautifully crafted retreat.
          </p>
          <div className="mt-6 flex items-center gap-4">
            {showInstagram && (
              <Link
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                prefetch={false}
                className="rounded-full border border-cream/20 p-2.5 hover:border-blush hover:text-blush transition"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </Link>
            )}
            <Link
              href={`tel:${env.business.phone}`}
              className="rounded-full border border-cream/20 p-2.5 hover:border-blush hover:text-blush transition"
              aria-label="Phone"
            >
              <Phone size={18} />
            </Link>
            <Link
              href={`mailto:${env.business.email}`}
              className="rounded-full border border-cream/20 p-2.5 hover:border-blush hover:text-blush transition"
              aria-label="Email"
            >
              <Mail size={18} />
            </Link>
          </div>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-[0.25em] text-blush mb-5">
            Explore
          </h3>
          <ul className="space-y-3 text-sm">
            <li><Link href="/services" prefetch={false} className="hover:text-blush transition">Services &amp; Pricing</Link></li>
            <li><Link href="/book" prefetch={false} className="hover:text-blush transition">Book an Appointment</Link></li>
            <li><Link href="/about" prefetch={false} className="hover:text-blush transition">About Lux Spa</Link></li>
            <li><Link href="/contact" prefetch={false} className="hover:text-blush transition">Visit Us</Link></li>
            <li><Link href="/privacy" prefetch={false} className="hover:text-blush transition">Privacy Policy</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-[0.25em] text-blush mb-5">
            Visit
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2.5">
              <MapPin size={16} className="mt-0.5 shrink-0 text-blush" />
              <span>{env.business.address}</span>
            </li>
            <li className="flex gap-2.5">
              <Clock size={16} className="mt-0.5 shrink-0 text-blush" />
              <span>
                Mon–Fri {env.hours.weekday}
                <br />
                Sat {env.hours.saturday}
                <br />
                Sun {env.hours.sunday}
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/50">
          <p>© {year} {env.business.name}. All rights reserved.</p>
          <p className="font-script text-base text-blush/80">Luxury · Comfort · Rejuvenation</p>
        </div>
      </div>
    </footer>
  );
}