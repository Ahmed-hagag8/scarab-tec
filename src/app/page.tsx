import { CodeFieldCanvas } from "@/components/CodeFieldCanvas";
import { HeroSection } from "@/components/home/HeroSection";
import { ManifestoSection } from "@/components/home/ManifestoSection";
import { SolutionsSection } from "@/components/home/SolutionsSection";
import { ApproachSection } from "@/components/home/ApproachSection";
import { SelectedWork } from "@/components/home/SelectedWork";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { FinalCta } from "@/components/home/FinalCta";

export default function HomePage() {
  return (
    <div className="relative">
      {/* Persistent full-page hero coding background */}
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 50% at 50% 32%, rgba(0, 194, 255, 0.14) 0%, rgba(6, 9, 15, 0) 70%)",
          }}
        />
        <CodeFieldCanvas density={72} />
      </div>

      {/* All homepage sections floating above the continuous background */}
      <div className="relative z-10">
        {/* 1. Hero */}
        <HeroSection />
        {/* 2. Value Proposition */}
        <ManifestoSection />
        {/* 3. Our Solutions */}
        <SolutionsSection />
        {/* The Approach */}
        <ApproachSection />
        {/* 4. Featured Projects */}
        <SelectedWork />
        {/* 5. Why Choose Us */}
        <WhyChooseSection />
        {/* 6. Final CTA (+ Footer from layout.tsx) */}
        <FinalCta />
      </div>
    </div>
  );
}
