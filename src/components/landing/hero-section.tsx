"use client";

import { Button } from "@/components/ui";
import { ArrowRight, Link2 } from "lucide-react";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg-secondary/50 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left column - Text */}
          <div className="max-w-xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary leading-tight">
              Short links,{" "}
              <span className="text-gradient">big results</span>
            </h1>
            <p className="mt-6 text-lg text-text-secondary leading-relaxed">
              Turn long URLs into powerful marketing tools. Track every click,
              optimize every campaign, grow your reach.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link href="/signup">
                <Button size="lg" className="w-full sm:w-auto">
                  Get started free
                  <ArrowRight size={18} />
                </Button>
              </Link>
              <Link href="/pricing">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  See pricing
                </Button>
              </Link>
            </div>
            <p className="mt-4 text-sm text-text-tertiary">
              Free forever. No credit card required.
            </p>
          </div>

          {/* Right column - Visual */}
          <div className="relative">
            <div className="bg-bg-secondary border border-border rounded-2xl p-6 shadow-2xl">
              {/* Mock URL shortening animation */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-bg-tertiary rounded-lg">
                  <Link2 className="text-text-tertiary shrink-0" size={20} />
                  <span className="text-text-tertiary text-sm truncate">
                    https://example.com/very/long/marketing/campaign/url/2024
                  </span>
                </div>
                <div className="flex justify-center">
                  <div className="w-8 h-8 rounded-full bg-accent-primary/20 flex items-center justify-center">
                    <ArrowRight className="text-accent-primary" size={16} />
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-accent-primary/10 border border-accent-primary/20 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Link2 className="text-accent-primary shrink-0" size={20} />
                    <span className="text-accent-primary font-medium">
                      shorty.vercel.app/abc123
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-success font-medium">1,234</span>
                    <span className="text-text-tertiary">clicks</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent-primary/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent-secondary/10 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
