import { Navbar, Footer } from "@/components/landing";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Shorty Privacy Policy - How we collect, use, and protect your data.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-bg-primary">
      <Navbar />

      <main className="container mx-auto px-4 py-16 max-w-3xl">
        <h1 className="text-4xl font-bold text-text-primary mb-8">
          Privacy Policy
        </h1>
        <p className="text-text-secondary mb-8">
          Last updated: January 5, 2026
        </p>

        <div className="prose prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-semibold text-text-primary mb-4">
              1. Information We Collect
            </h2>
            <p className="text-text-secondary mb-4">
              We collect information you provide directly to us, such as when you
              create an account, create short links, or contact us for support.
            </p>
            <ul className="list-disc list-inside text-text-secondary space-y-2">
              <li>Account information (email, name, password)</li>
              <li>Links you create and their destinations</li>
              <li>Click analytics (referrer, country, device type)</li>
              <li>Payment information (processed securely by Stripe)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text-primary mb-4">
              2. How We Use Your Information
            </h2>
            <p className="text-text-secondary mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc list-inside text-text-secondary space-y-2">
              <li>Provide, maintain, and improve our services</li>
              <li>Process transactions and send related information</li>
              <li>Send technical notices, updates, and support messages</li>
              <li>Respond to your comments and questions</li>
              <li>Monitor and analyze trends, usage, and activities</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text-primary mb-4">
              3. Information Sharing
            </h2>
            <p className="text-text-secondary">
              We do not sell, trade, or otherwise transfer your personal
              information to third parties. We may share information with:
            </p>
            <ul className="list-disc list-inside text-text-secondary space-y-2 mt-4">
              <li>Service providers who assist in our operations (Stripe, Supabase)</li>
              <li>Analytics providers (Mixpanel) to understand usage</li>
              <li>Law enforcement when required by law</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text-primary mb-4">
              4. Data Security
            </h2>
            <p className="text-text-secondary">
              We implement appropriate security measures to protect your personal
              information. All data is encrypted in transit and at rest. We use
              bank-level encryption for sensitive data.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text-primary mb-4">
              5. Your Rights (GDPR)
            </h2>
            <p className="text-text-secondary mb-4">
              If you are a resident of the European Union, you have the right to:
            </p>
            <ul className="list-disc list-inside text-text-secondary space-y-2">
              <li>Access your personal data</li>
              <li>Correct inaccurate personal data</li>
              <li>Request deletion of your personal data</li>
              <li>Object to processing of your personal data</li>
              <li>Data portability</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text-primary mb-4">
              6. Cookies
            </h2>
            <p className="text-text-secondary">
              We use cookies to maintain your session and preferences. We also use
              analytics cookies to understand how you use our service. You can
              control cookies through your browser settings.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text-primary mb-4">
              7. Contact Us
            </h2>
            <p className="text-text-secondary">
              If you have any questions about this Privacy Policy, please contact
              us at{" "}
              <a
                href="mailto:privacy@shorty.vercel.app"
                className="text-accent-primary hover:underline"
              >
                privacy@shorty.vercel.app
              </a>
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
