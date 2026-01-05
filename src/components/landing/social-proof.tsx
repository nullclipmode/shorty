export function SocialProofSection() {
  // Placeholder company names for the test build
  const companies = [
    "TechCorp",
    "GrowthLab",
    "MediaPro",
    "StartupX",
    "AgencyOne",
    "BrandCo",
  ];

  return (
    <section className="py-12 border-y border-border/50">
      <div className="container mx-auto px-4">
        <p className="text-center text-sm text-text-tertiary mb-8">
          Trusted by 10,000+ marketers and growing
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {companies.map((company) => (
            <div
              key={company}
              className="text-text-tertiary/50 font-semibold text-lg hover:text-text-tertiary transition-colors"
            >
              {company}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
