"use client";

import { useState } from "react";
import { Button, Input } from "@/components/ui";
import { Link2, Zap, Clock, Gift } from "lucide-react";

export function TryItNowSection() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleShorten = async () => {
    if (!url) return;

    setIsLoading(true);
    // Simulate API call for demo
    await new Promise((resolve) => setTimeout(resolve, 800));
    const code = Math.random().toString(36).substring(2, 8);
    setShortUrl(`shorty.vercel.app/${code}`);
    setIsLoading(false);
  };

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-text-primary">
              Try our free link shortener
            </h2>
          </div>

          <div className="bg-bg-secondary border border-border rounded-xl p-6 md:p-8">
            <div className="flex flex-col md:flex-row gap-3">
              <Input
                placeholder="Paste your long URL here"
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value);
                  setShortUrl("");
                }}
                icon={<Link2 size={18} />}
                className="flex-1"
              />
              <Button
                onClick={handleShorten}
                isLoading={isLoading}
                disabled={!url}
                className="shrink-0"
              >
                Shorten it
              </Button>
            </div>

            {shortUrl && (
              <div className="mt-4 p-4 bg-accent-primary/10 border border-accent-primary/20 rounded-lg">
                <p className="text-sm text-text-secondary mb-1">Your short link:</p>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-accent-primary font-medium">{shortUrl}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigator.clipboard.writeText(`https://${shortUrl}`)}
                  >
                    Copy
                  </Button>
                </div>
              </div>
            )}

            <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm text-text-secondary">
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-accent-primary" />
                <span>No signup required</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap size={16} className="text-accent-primary" />
                <span>Instant short link</span>
              </div>
              <div className="flex items-center gap-2">
                <Gift size={16} className="text-accent-primary" />
                <span>Free forever</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
