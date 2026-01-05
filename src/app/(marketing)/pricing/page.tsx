"use client";

import { useState } from "react";
import { Navbar, Footer } from "@/components/landing";
import { Button, Badge } from "@/components/ui";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

const plans = {
  monthly: {
    free: { price: "$0", period: "/mo" },
    pro: { price: "$5", period: "/mo", savings: "" },
  },
  yearly: {
    free: { price: "$0", period: "/mo" },
    pro: { price: "$50", period: "/yr", savings: "Save 18%" },
  },
};

const freeFeatures = [
  { text: "10 short links", included: true },
  { text: "Basic click tracking", included: true },
  { text: "QR codes (with watermark)", included: true },
  { text: "Custom back-halves", included: false },
  { text: "UTM builder", included: false },
  { text: "Advanced analytics", included: false },
  { text: "Includes ads", included: true, note: true },
];

const proFeatures = [
  { text: "Unlimited short links", included: true },
  { text: "Full click analytics", included: true },
  { text: "QR codes (no watermark)", included: true },
  { text: "Custom back-halves", included: true },
  { text: "UTM builder", included: true },
  { text: "Referrer tracking", included: true },
  { text: "Click-over-time charts", included: true },
  { text: "No ads", included: true },
];

const faqs = [
  {
    question: "Can I cancel anytime?",
    answer: "Yes, cancel anytime from your account.",
  },
  {
    question: "What happens to my links if I downgrade?",
    answer:
      "Links stay active, you just can't create new ones past the free limit.",
  },
  {
    question: "Do you offer refunds?",
    answer: "Yes, within 7 days of purchase.",
  },
  {
    question: "Is my data secure?",
    answer: "Yes, we use encryption and never sell your data.",
  },
];

export default function PricingPage() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">(
    "yearly"
  );

  const currentPlans = plans[billingPeriod];

  return (
    <div className="min-h-screen bg-bg-primary">
      <Navbar />

      <main className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-text-primary mb-4">
            Simple, transparent pricing
          </h1>
          <p className="text-lg text-text-secondary">
            Pick a plan that works for you. Upgrade or cancel anytime.
          </p>
        </div>

        {/* Billing toggle */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <button
            onClick={() => setBillingPeriod("monthly")}
            className={cn(
              "px-4 py-2 rounded-lg font-medium transition-colors",
              billingPeriod === "monthly"
                ? "bg-bg-secondary text-text-primary"
                : "text-text-secondary hover:text-text-primary"
            )}
          >
            Pay monthly
          </button>
          <button
            onClick={() => setBillingPeriod("yearly")}
            className={cn(
              "px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2",
              billingPeriod === "yearly"
                ? "bg-bg-secondary text-text-primary"
                : "text-text-secondary hover:text-text-primary"
            )}
          >
            Pay annually
            <Badge variant="success">Save 18%</Badge>
          </button>
        </div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-20">
          {/* Free plan */}
          <div className="bg-bg-secondary border border-border rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-text-primary mb-2">Free</h2>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-4xl font-bold text-text-primary">
                {currentPlans.free.price}
              </span>
              <span className="text-text-secondary">
                {currentPlans.free.period}
              </span>
            </div>

            <Link href="/signup">
              <Button variant="secondary" className="w-full mb-8">
                Get started
              </Button>
            </Link>

            <ul className="space-y-3">
              {freeFeatures.map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  {feature.included ? (
                    <Check
                      size={18}
                      className={feature.note ? "text-warning" : "text-success"}
                    />
                  ) : (
                    <X size={18} className="text-text-tertiary" />
                  )}
                  <span
                    className={
                      feature.included ? "text-text-primary" : "text-text-tertiary"
                    }
                  >
                    {feature.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pro plan */}
          <div className="bg-bg-secondary border-2 border-accent-primary rounded-2xl p-8 relative">
            <Badge
              variant="pro"
              className="absolute -top-3 left-1/2 -translate-x-1/2"
            >
              Popular
            </Badge>

            <h2 className="text-2xl font-bold text-text-primary mb-2">Pro</h2>
            <div className="flex items-baseline gap-1 mb-2">
              <span className="text-4xl font-bold text-text-primary">
                {currentPlans.pro.price}
              </span>
              <span className="text-text-secondary">
                {currentPlans.pro.period}
              </span>
            </div>
            {billingPeriod === "yearly" && (
              <p className="text-sm text-success mb-4">
                {currentPlans.pro.savings}
              </p>
            )}

            <Link href="/checkout">
              <Button className="w-full mb-8">Start free trial</Button>
            </Link>

            <ul className="space-y-3">
              {proFeatures.map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  <Check size={18} className="text-success" />
                  <span className="text-text-primary">{feature.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-text-primary text-center mb-8">
            Frequently asked questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-bg-secondary border border-border rounded-xl p-6"
              >
                <h3 className="font-semibold text-text-primary mb-2">
                  {faq.question}
                </h3>
                <p className="text-text-secondary">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
