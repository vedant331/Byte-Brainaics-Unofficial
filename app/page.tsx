import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { Stats } from "@/components/landing/stats";
import { WhyParticipate, Tracks, ByteCoins, Schedule, Prizes, Sponsors } from "@/components/landing/sections";
import { Faq } from "@/components/landing/faq";
import { RegisterCta } from "@/components/landing/cta";
import { Footer } from "@/components/landing/footer";
import { FloatingCta } from "@/components/landing/floating-cta";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <WhyParticipate />
        <Tracks />
        <ByteCoins />
        <Schedule />
        <Prizes />
        <Sponsors />
        <RegisterCta />
        <Faq />
      </main>
      <Footer />
      <FloatingCta />
    </>
  );
}
