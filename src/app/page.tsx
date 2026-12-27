import { Hero } from "@/components/sections/Hero";
import { MarqueeRibbon } from "@/components/sections/MarqueeRibbon";
import { SignatureServices } from "@/components/sections/SignatureServices";
import { About } from "@/components/sections/About";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { LocationCta } from "@/components/sections/LocationCta";

export const dynamic = "force-static";

export default function HomePage() {
  return (
    <>
      <Hero />
      <MarqueeRibbon />
      <SignatureServices />
      <About />
      <Gallery />
      <Testimonials />
      <Faq />
      <LocationCta />
    </>
  );
}
