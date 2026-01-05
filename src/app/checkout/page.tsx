"use client";

import { useState } from "react";
import { Button, Input, Toggle, Badge, Logo } from "@/components/ui";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";

const planBenefits = [
  "Unlimited short links",
  "Full click analytics",
  "QR codes (no watermark)",
  "Custom back-halves",
  "UTM builder",
  "No ads",
];

export default function CheckoutPage() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">(
    "yearly"
  );
  const [formData, setFormData] = useState({
    organization: "",
    country: "United States",
    address: "",
    taxCode: "",
  });
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [showCoupon, setShowCoupon] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const price = billingPeriod === "yearly" ? "$50.00" : "$5.00";
  const cycle = billingPeriod === "yearly" ? "Yearly" : "Monthly";

  const handleSubmit = async () => {
    if (!agreedToTerms) return;

    setIsLoading(true);

    try {
      const response = await fetch("/api/billing/create-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          billingPeriod,
          organization: formData.organization,
          country: formData.country,
        }),
      });

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error("Checkout error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary">
      <nav className="border-b border-border py-4">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <Logo />
          <Link
            href="/pricing"
            className="text-text-secondary hover:text-text-primary flex items-center gap-2"
          >
            <ArrowLeft size={16} />
            Back to pricing
          </Link>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12">
          {/* Left column - Contact info */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-1 bg-accent-primary rounded-full" />
              <h2 className="text-lg font-semibold text-text-primary">
                Contact Information
              </h2>
            </div>

            <div className="space-y-4">
              <Input
                label="Organization name"
                placeholder="Your company or name"
                value={formData.organization}
                onChange={(e) =>
                  setFormData({ ...formData, organization: e.target.value })
                }
              />

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-1.5">
                  Country/region
                </label>
                <select
                  value={formData.country}
                  onChange={(e) =>
                    setFormData({ ...formData, country: e.target.value })
                  }
                  className="w-full h-10 px-3 bg-bg-tertiary border border-border rounded-lg text-text-primary focus:outline-none focus:border-accent-primary"
                >
                  <option>United States</option>
                  <option>United Kingdom</option>
                  <option>Canada</option>
                  <option>Australia</option>
                  <option>Germany</option>
                  <option>France</option>
                  <option>Other</option>
                </select>
              </div>

              <Input
                label="Address (optional)"
                placeholder="Street address"
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
              />

              <Input
                label="Tax code (optional)"
                placeholder="VAT or tax ID"
                value={formData.taxCode}
                onChange={(e) =>
                  setFormData({ ...formData, taxCode: e.target.value })
                }
              />

              <div className="pt-4">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreedToTerms}
                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                    className="mt-1 w-4 h-4 rounded border-border bg-bg-tertiary text-accent-primary focus:ring-accent-primary"
                  />
                  <span className="text-sm text-text-secondary">
                    I agree to the{" "}
                    <Link
                      href="/terms"
                      className="text-accent-primary hover:underline"
                    >
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link
                      href="/privacy"
                      className="text-accent-primary hover:underline"
                    >
                      Privacy Policy
                    </Link>
                  </span>
                </label>
              </div>

              <Button
                onClick={handleSubmit}
                disabled={!agreedToTerms}
                isLoading={isLoading}
                className="w-full mt-4"
                size="lg"
              >
                Subscribe
              </Button>
            </div>
          </div>

          {/* Right column - Order summary */}
          <div>
            <div className="bg-bg-secondary border border-border rounded-xl p-6">
              {/* Billing toggle */}
              <div className="flex items-center justify-center gap-2 mb-6 p-1 bg-bg-tertiary rounded-lg">
                <button
                  onClick={() => setBillingPeriod("monthly")}
                  className={cn(
                    "flex-1 py-2 rounded-md text-sm font-medium transition-colors",
                    billingPeriod === "monthly"
                      ? "bg-bg-secondary text-text-primary"
                      : "text-text-secondary"
                  )}
                >
                  Pay monthly
                </button>
                <button
                  onClick={() => setBillingPeriod("yearly")}
                  className={cn(
                    "flex-1 py-2 rounded-md text-sm font-medium transition-colors flex items-center justify-center gap-1",
                    billingPeriod === "yearly"
                      ? "bg-bg-secondary text-text-primary"
                      : "text-text-secondary"
                  )}
                >
                  Pay annually
                  {billingPeriod === "yearly" && (
                    <Badge variant="success" className="text-xs">
                      Save 18%
                    </Badge>
                  )}
                </button>
              </div>

              {/* Plan details */}
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-text-secondary">Plan</span>
                  <span className="text-text-primary font-medium">
                    Pro plan
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Price</span>
                  <span className="text-text-primary font-medium">{price}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Billing cycle</span>
                  <span className="text-text-primary">{cycle}</span>
                </div>
              </div>

              {/* Benefits */}
              <button
                onClick={() => {}}
                className="w-full text-left text-sm text-accent-primary hover:underline mb-4"
              >
                View plan benefits
              </button>

              <div className="border-t border-border pt-4 mb-4">
                {!showCoupon ? (
                  <button
                    onClick={() => setShowCoupon(true)}
                    className="text-sm text-accent-primary hover:underline"
                  >
                    I have a coupon
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <Input
                      placeholder="Coupon code"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="flex-1"
                    />
                    <Button variant="secondary" size="sm">
                      Apply
                    </Button>
                  </div>
                )}
              </div>

              <div className="border-t border-border pt-4">
                <div className="flex justify-between text-lg font-semibold">
                  <span className="text-text-primary">Due today</span>
                  <span className="text-text-primary">{price}</span>
                </div>
                <p className="text-xs text-text-tertiary mt-2">
                  Your plan will automatically renew on{" "}
                  {new Date(
                    Date.now() +
                      (billingPeriod === "yearly"
                        ? 365 * 24 * 60 * 60 * 1000
                        : 30 * 24 * 60 * 60 * 1000)
                  ).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
