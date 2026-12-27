import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { CurtainReveal } from "@/components/ui/CurtainReveal";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";

const STATS = [
  { value: 27, suffix: "", label: "Curated Treatments" },
  { value: 6, suffix: "", label: "Therapy Categories" },
  { value: 500, suffix: "+", label: "Guests Welcomed" },
  { value: 4.9, suffix: "/5", label: "Average Rating" },
];

export function About() {
  return (
    <section className="bg-forest text-cream py-24 sm:py-32 overflow-hidden">
      <Container size="wide">
        <div className="grid gap-14 lg:gap-20 lg:grid-cols-2 items-center">
          <ScrollReveal>
            <div className="relative">
              <CurtainReveal className="rounded-3xl shadow-2xl">
                <div className="relative aspect-[4/5]">
                  <Image
                    src="/images/about-sanctuary.jpg"
                    alt="A serene treatment room at Niraante Wellness"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </CurtainReveal>
              <CurtainReveal
                delay={0.2}
                className="absolute -bottom-8 -right-4 sm:-right-12 hidden sm:block aspect-square w-44 rounded-3xl shadow-2xl border-4 border-forest"
              >
                <div className="relative w-full h-full">
                  <Image
                    src="/images/services/ayurveda-potli.jpg"
                    alt="Warm Ayurvedic herbal potli and oils"
                    fill
                    sizes="200px"
                    className="object-cover"
                  />
                </div>
              </CurtainReveal>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p className="text-xs uppercase tracking-[0.3em] text-blush mb-5">
              About Niraante Wellness
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-medium leading-tight text-balance">
              A peaceful escape at <span className="font-script text-blush">Radhe Upavan</span> Resort.
            </h2>
            <p className="mt-6 text-cream/80 leading-relaxed text-pretty">
              Come, treat yourself to a luxurious and peaceful escape at Niraante
              Wellness. We believe true wellness should feel effortless — a serene
              sanctuary in Ahmedabad where peace and comfort welcome you from your
              first deep breath at our door to the last sip of warm tea before you leave.
            </p>
            <p className="mt-4 text-cream/80 leading-relaxed text-pretty">
              Our experienced spa therapists are trained in restorative
              techniques — Swedish, Balinese, Thai Heal, Ayurvedic Abhyanga, and
              Hot Stone therapies — and take the time to read your body, not just your booking form.
            </p>

            <div className="mt-12 grid grid-cols-2 gap-8">
              {STATS.map((s) => (
                <div key={s.label}>
                  <div className="font-display text-4xl text-blush">
                    <AnimatedNumber value={s.value} suffix={s.suffix} />
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-[0.2em] text-cream/60">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}