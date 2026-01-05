"use client";

import { useEffect, useState, use } from "react";
import { createClient } from "@/lib/supabase/client";
import { Logo, Button } from "@/components/ui";
import Link from "next/link";
import { addUtmParams } from "@/lib/utils";

interface RedirectPageProps {
  params: Promise<{ code: string }>;
}

export default function RedirectPage({ params }: RedirectPageProps) {
  const { code } = use(params);
  const [countdown, setCountdown] = useState(3);
  const [link, setLink] = useState<{
    destination_url: string;
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
    utm_term?: string;
    utm_content?: string;
  } | null>(null);
  const [showInterstitial, setShowInterstitial] = useState(false);
  const [error, setError] = useState(false);

  const supabase = createClient();

  useEffect(() => {
    async function loadLink() {
      // Get link by short code
      const { data: linkData, error: linkError } = await supabase
        .from("links")
        .select(
          `
          id,
          destination_url,
          user_id,
          utm_source,
          utm_medium,
          utm_campaign,
          utm_term,
          utm_content
        `
        )
        .eq("short_code", code)
        .single();

      if (linkError || !linkData) {
        setError(true);
        return;
      }

      // Get user's plan to determine if we show interstitial
      const { data: userData } = await supabase
        .from("users")
        .select("plan")
        .eq("id", linkData.user_id)
        .single();

      const isPro = userData?.plan === "pro";

      // Record click
      await supabase.from("clicks").insert({
        link_id: linkData.id,
        referrer: typeof document !== "undefined" ? document.referrer : null,
        user_agent:
          typeof navigator !== "undefined" ? navigator.userAgent : null,
      });

      // Build destination URL with UTM params
      const destinationUrl = addUtmParams(linkData.destination_url, {
        source: linkData.utm_source ?? undefined,
        medium: linkData.utm_medium ?? undefined,
        campaign: linkData.utm_campaign ?? undefined,
        term: linkData.utm_term ?? undefined,
        content: linkData.utm_content ?? undefined,
      });

      setLink({ ...linkData, destination_url: destinationUrl });

      if (isPro) {
        // Pro users: instant redirect
        window.location.href = destinationUrl;
      } else {
        // Free users: show interstitial
        setShowInterstitial(true);
      }
    }

    loadLink();
  }, [code]);

  // Countdown timer for interstitial
  useEffect(() => {
    if (!showInterstitial || !link) return;

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          window.location.href = link.destination_url;
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [showInterstitial, link]);

  if (error) {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text-primary mb-2">
            Link not found
          </h1>
          <p className="text-text-secondary mb-6">
            This short link doesn&apos;t exist or has been deleted.
          </p>
          <Link href="/">
            <Button>Go to Shorty</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (showInterstitial) {
    return (
      <div className="min-h-screen bg-bg-primary flex flex-col items-center justify-center p-4">
        <div className="text-center max-w-md">
          <Logo size="lg" className="mb-8" />

          <h1 className="text-xl font-semibold text-text-primary mb-2">
            Taking you to your destination...
          </h1>

          <div className="relative w-full h-2 bg-bg-tertiary rounded-full overflow-hidden my-6">
            <div
              className="absolute inset-y-0 left-0 bg-accent-primary transition-all duration-1000"
              style={{ width: `${((3 - countdown) / 3) * 100}%` }}
            />
          </div>

          <p className="text-3xl font-bold text-accent-primary mb-6">
            {countdown}
          </p>

          {/* Ad placeholder */}
          <div className="bg-bg-secondary border border-border rounded-xl p-8 mb-6">
            <p className="text-xs text-text-tertiary mb-2">Advertisement</p>
            <div className="bg-bg-tertiary rounded-lg aspect-video flex items-center justify-center">
              <span className="text-text-tertiary text-sm">
                Ad space (Google AdSense)
              </span>
            </div>
          </div>

          <p className="text-sm text-text-tertiary">
            Powered by{" "}
            <Link href="/" className="text-accent-primary hover:underline">
              Shorty
            </Link>
          </p>
        </div>
      </div>
    );
  }

  // Loading state
  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin w-8 h-8 border-2 border-accent-primary border-t-transparent rounded-full mx-auto mb-4" />
        <p className="text-text-secondary">Redirecting...</p>
      </div>
    </div>
  );
}
