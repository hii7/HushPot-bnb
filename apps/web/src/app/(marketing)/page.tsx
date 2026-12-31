import { Arrivals } from "@/features/landing/arrivals";
import { CanvasPreview } from "@/features/landing/canvas-preview";
import { Closing } from "@/features/landing/closing";
import { ContractChecks } from "@/features/landing/contract-checks";
import { Guarantees } from "@/features/landing/guarantees";
import { Hero } from "@/features/landing/hero";
import { LandingFooter } from "@/features/landing/landing-footer";
import { LandingHeader } from "@/features/landing/landing-header";
import { LandingMotion } from "@/features/landing/motion/landing-motion";
import { StackMarquee } from "@/features/landing/stack-marquee";
import { StepCarousel } from "@/features/landing/step-carousel";
import { ViewerOrbits } from "@/features/landing/viewer-orbits";

export default function LandingPage() {
  return (
    <LandingMotion>
      <LandingHeader />
      <main>
        <Hero />
        <StackMarquee />
        <CanvasPreview />
        <ContractChecks />
        <ViewerOrbits />
        <Arrivals />
        <StepCarousel />
        <Guarantees />
        <Closing />
      </main>
      <LandingFooter />
    </LandingMotion>
  );
}
