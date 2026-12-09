import { AboutSwapsSection } from "@/features/landing/components/about-swaps-section"
import { CommunitySection } from "@/features/landing/components/community-section"
import { FaqSection } from "@/features/landing/components/faq-section"
import { FeatureCardsSection } from "@/features/landing/components/feature-cards-section"
import { HeroSection } from "@/features/landing/components/hero-section"

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <AboutSwapsSection />
      <FeatureCardsSection />
      <CommunitySection />
      <FaqSection />
    </>
  )
}
