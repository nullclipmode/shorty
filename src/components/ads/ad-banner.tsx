"use client";

import { useEffect } from "react";

interface AdBannerProps {
  slot: string;
  format?: "auto" | "horizontal" | "vertical" | "rectangle";
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle: unknown[];
  }
}

export function AdBanner({
  slot,
  format = "auto",
  className = "",
}: AdBannerProps) {
  useEffect(() => {
    try {
      if (typeof window !== "undefined" && window.adsbygoogle) {
        window.adsbygoogle.push({});
      }
    } catch {
      console.error("AdSense error");
    }
  }, []);

  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

  if (!clientId) {
    // Development placeholder
    return (
      <div
        className={`bg-bg-secondary border border-border rounded-lg p-4 text-center ${className}`}
      >
        <p className="text-xs text-text-tertiary mb-2">Advertisement</p>
        <div className="bg-bg-tertiary rounded aspect-video flex items-center justify-center">
          <span className="text-text-tertiary text-sm">Ad space</span>
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      <p className="text-xs text-text-tertiary mb-1">Advertisement</p>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={clientId}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
