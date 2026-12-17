import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { env } from "@/lib/env";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Privacy Policy · Lux Spa & Wellness",
  description:
    "How Lux Spa & Wellness handles your information — no tracking cookies, no payment storage, no third-party ad pixels. Booking details stored locally for convenience only.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <section className="relative pt-32 sm:pt-40 pb-20 bg-forest text-cream overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-forest-dark to-forest" />
        </div>
        <Container className="relative">
          <p className="text-xs uppercase tracking-[0.35em] text-blush">Policy</p>
          <h1 className="mt-4 font-display text-5xl sm:text-7xl font-medium text-balance max-w-3xl">
            Privacy <span className="font-script text-blush">Policy</span>.
          </h1>
        </Container>
      </section>

      <section className="bg-cream py-20 sm:py-28">
        <Container size="narrow">
          <div className="space-y-12 text-ink-muted leading-relaxed">
            <div>
              <h2 className="font-display text-2xl text-forest-dark">1. Data we do not collect</h2>
              <p className="mt-3 text-pretty">
                Lux Spa & Wellness does not use tracking cookies, analytics pixels, or third-party
                advertising scripts. We do not collect or store payment card details on this website.
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-forest-dark">2. Booking form convenience storage</h2>
              <p className="mt-3 text-pretty">
                When you use the booking form, your name, phone number, email, and preferred contact
                channel are saved <strong>only in your browser's localStorage</strong> under the
                <code className="bg-forest/10 px-1.5 rounded font-mono text-xs">lux-spa:customer</code>
                key. This is purely for auto-fill convenience on return visits. No data leaves your
                device unless you submit the form.
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-forest-dark">3. What happens when you submit a booking</h2>
              <p className="mt-3 text-pretty">
                Submitting the booking form sends your request directly to us via your chosen channel:
              </p>
              <ul className="mt-3 ml-6 list-disc space-y-2 text-pretty">
                <li>
                  <strong>WhatsApp (default):</strong> Opens a pre-filled chat at
                  <code className="bg-forest/10 px-1.5 rounded font-mono text-xs">https://wa.me/+918347125596</code>
                  with your service, date, time, name, phone, and email. We receive it in our WhatsApp
                  Business app on our phone — no third-party server.
                </li>
                <li>
                  <strong>Email (optional, requires EmailJS config):</strong> If enabled, a
                  confirmation email is sent via EmailJS client-side SDK to
                  <code className="bg-forest/10 px-1.5 rounded font-mono text-xs">{env.business.email}</code>.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-2xl text-forest-dark">4. Contact information we hold</h2>
              <p className="mt-3 text-pretty">
                If you book or contact us, we may retain your name, phone number, and email in our
                WhatsApp chat history, email inbox, or appointment calendar to manage your visit.
                We do not sell or share this with marketers.
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-forest-dark">5. Your rights</h2>
              <p className="mt-3 text-pretty">
                You can ask us to delete any information we hold about you at any time. Contact us:
              </p>
              <ul className="mt-3 ml-6 list-disc space-y-1 text-pretty">
                <li>Email: <a href={`mailto:${env.business.email}`} className="text-forest-dark hover:text-blush underline underline-offset-2">{env.business.email}</a></li>
                <li>WhatsApp: <a href={`https://wa.me/${env.business.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-forest-dark hover:text-blush underline underline-offset-2">+91 83471 25596</a></li>
                <li>In person: {env.business.address}</li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-2xl text-forest-dark">6. External links</h2>
              <p className="mt-3 text-pretty">
                Our site may link to Instagram, Google Maps, or WhatsApp. Those platforms have their
                own privacy policies. We are not responsible for their data practices.
              </p>
            </div>

            <div className="border-t border-forest/10 pt-8">
              <p className="text-sm text-ink-muted/70">
                Last updated: {new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}