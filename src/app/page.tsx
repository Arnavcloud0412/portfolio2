import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PortfolioMetricsSection } from "@/components/sections/PortfolioMetricsSection";
import { QuickInfoSection } from "@/components/sections/QuickInfoSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { TimelineSection } from "@/components/sections/TimelineSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { PostWorkParticles } from "@/components/effects/PostWorkParticles";

export default function HomePage() {
  return (
    <>
      <HeroSection />

      {/* Card 1 — Quick Info rises over the pinned postcard */}
      <div className="rise-sheet relative z-20 -mt-[100svh]">
        <div className="relative z-0 h-[200vh]">
          <div className="sticky top-0 z-0 min-h-[100svh]">
            <QuickInfoSection />
          </div>
        </div>

        {/* Card 2 — Work (and the rest) rises over Quick Info */}
        <div className="rise-sheet relative z-30 -mt-[100svh]">
          <WorkSection />

          <div className="relative bg-[#060706]">
            <PostWorkParticles />
            <div className="relative z-[1]">
              <PortfolioMetricsSection />
              <TimelineSection />
              <SkillsSection />
              <AboutSection />
              <ContactSection />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
