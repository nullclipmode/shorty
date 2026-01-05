import {
  Navbar,
  HeroSection,
  SocialProofSection,
  TryItNowSection,
  BuiltForTeamsSection,
  WhyShortySection,
  SecurityBadgesSection,
  FeaturesTabsSection,
  StatsSection,
  TestimonialSection,
  FAQSection,
  FinalCTASection,
  Footer,
} from "@/components/landing";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-bg-primary">
      <Navbar />
      <main>
        {/* Section 1: Hero */}
        <HeroSection />

        {/* Section 2: Social Proof Logos */}
        <SocialProofSection />

        {/* Section 3: Try It Now */}
        <TryItNowSection />

        {/* Section 4: Built For Teams */}
        <BuiltForTeamsSection />

        {/* Section 5: Why Shorty */}
        <WhyShortySection />

        {/* Section 6: Security Badges */}
        <SecurityBadgesSection />

        {/* Section 7: Features Deep Dive */}
        <FeaturesTabsSection />

        {/* Section 8: Stats */}
        <StatsSection />

        {/* Section 9: Testimonial */}
        <TestimonialSection />

        {/* Section 10: FAQ */}
        <FAQSection />

        {/* Section 11: Final CTA */}
        <FinalCTASection />
      </main>

      {/* Section 12: Footer */}
      <Footer />
    </div>
  );
}
