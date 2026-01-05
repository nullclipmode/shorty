import { Navbar, Footer } from "@/components/landing";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Shorty Terms of Service - Rules and guidelines for using our service.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-bg-primary">
      <Navbar />

      <main className="container mx-auto px-4 py-16 max-w-3xl">
        <h1 className="text-4xl font-bold text-text-primary mb-8">
          Terms of Service
        </h1>
        <p className="text-text-secondary mb-8">
          Last updated: January 5, 2026
        </p>

        <div className="prose prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-semibold text-text-primary mb-4">
              1. Acceptance of Terms
            </h2>
            <p className="text-text-secondary">
              By accessing and using Shorty, you accept and agree to be bound by
              the terms and provisions of this agreement. If you do not agree to
              these terms, please do not use our service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text-primary mb-4">
              2. Description of Service
            </h2>
            <p className="text-text-secondary">
              Shorty provides URL shortening services that allow users to create
              shortened links, track click analytics, and manage their links
              through our platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text-primary mb-4">
              3. Acceptable Use
            </h2>
            <p className="text-text-secondary mb-4">
              You agree not to use Shorty for:
            </p>
            <ul className="list-disc list-inside text-text-secondary space-y-2">
              <li>Any unlawful purpose or to promote illegal activities</li>
              <li>Distributing malware, viruses, or harmful code</li>
              <li>Phishing, scams, or fraudulent activities</li>
              <li>Harassment, abuse, or harm to others</li>
              <li>Spamming or sending unsolicited communications</li>
              <li>Infringing on intellectual property rights</li>
              <li>Circumventing our security measures</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text-primary mb-4">
              4. Account Termination
            </h2>
            <p className="text-text-secondary">
              We reserve the right to terminate or suspend your account at any
              time, without prior notice, for conduct that we believe violates
              these Terms of Service or is harmful to other users, us, or third
              parties, or for any other reason.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text-primary mb-4">
              5. Subscription and Billing
            </h2>
            <p className="text-text-secondary mb-4">
              Pro subscriptions are billed monthly or annually. By subscribing,
              you agree to:
            </p>
            <ul className="list-disc list-inside text-text-secondary space-y-2">
              <li>Automatic renewal unless cancelled before the billing date</li>
              <li>Provide accurate payment information</li>
              <li>Pay the applicable fees for your subscription plan</li>
            </ul>
            <p className="text-text-secondary mt-4">
              Refunds are available within 7 days of purchase. After 7 days, no
              refunds will be issued.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text-primary mb-4">
              6. Link Retention
            </h2>
            <p className="text-text-secondary">
              Links created on the free plan remain active as long as your account
              exists. If you downgrade from Pro to Free, your existing links will
              continue to work, but you will not be able to create new links beyond
              the free limit.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text-primary mb-4">
              7. Limitation of Liability
            </h2>
            <p className="text-text-secondary">
              Shorty is provided "as is" without warranties of any kind. We are
              not liable for any indirect, incidental, special, consequential, or
              punitive damages resulting from your use of the service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text-primary mb-4">
              8. Changes to Terms
            </h2>
            <p className="text-text-secondary">
              We reserve the right to modify these terms at any time. We will
              notify users of significant changes via email or through the
              service. Continued use of Shorty after changes constitutes
              acceptance of the new terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-text-primary mb-4">
              9. Contact
            </h2>
            <p className="text-text-secondary">
              For questions about these Terms, contact us at{" "}
              <a
                href="mailto:legal@shorty.vercel.app"
                className="text-accent-primary hover:underline"
              >
                legal@shorty.vercel.app
              </a>
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
