"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Plus, BarChart3, Settings2, Share2 } from "lucide-react";

const tabs = [
  {
    id: "create",
    label: "Create",
    icon: Plus,
    features: [
      "Shorten any URL in seconds",
      "Add custom back-halves (Pro)",
      "Generate QR codes automatically",
      "Bulk import from CSV",
    ],
  },
  {
    id: "track",
    label: "Track",
    icon: BarChart3,
    features: [
      "See every click in real-time",
      "Track referrers and sources",
      "Geographic click data (Pro)",
      "Export reports anytime",
    ],
  },
  {
    id: "optimize",
    label: "Optimize",
    icon: Settings2,
    features: [
      "A/B test destinations",
      "UTM builder included",
      "Best time to share insights (Pro)",
      "Performance benchmarks",
    ],
  },
  {
    id: "share",
    label: "Share",
    icon: Share2,
    features: [
      "One-click copy to clipboard",
      "Direct share to social platforms",
      "Embed QR codes anywhere",
      "Email link reports to clients",
    ],
  },
];

export function FeaturesTabsSection() {
  const [activeTab, setActiveTab] = useState("create");

  const currentTab = tabs.find((t) => t.id === activeTab);

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary">
            Everything you need for link management
          </h2>
          <p className="mt-4 text-lg text-text-secondary">
            Powerful features, zero complexity.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Tab buttons */}
          <div className="flex justify-center gap-2 mb-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all",
                  activeTab === tab.id
                    ? "bg-accent-primary text-white"
                    : "bg-bg-secondary text-text-secondary hover:text-text-primary hover:bg-bg-tertiary"
                )}
              >
                <tab.icon size={18} />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="bg-bg-secondary border border-border rounded-xl p-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                {currentTab?.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-accent-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-accent-primary" />
                    </div>
                    <span className="text-text-primary">{feature}</span>
                  </div>
                ))}
              </div>
              <div className="bg-bg-tertiary rounded-lg aspect-video flex items-center justify-center">
                <span className="text-text-tertiary text-sm">
                  Screenshot preview
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
