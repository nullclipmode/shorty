"use client";

import { useState } from "react";
import { Button, Input, Badge } from "@/components/ui";
import { Link2, QrCode, Globe, HelpCircle } from "lucide-react";

interface EmptyStateProps {
  onCreateLink: (url: string) => void;
}

export function EmptyState({ onCreateLink }: EmptyStateProps) {
  const [url, setUrl] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      onCreateLink(url.trim());
    }
  };

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-text-primary mb-2">
          Welcome to Shorty!
        </h2>
        <p className="text-text-secondary">
          You haven&apos;t created any links yet. They will appear here.
        </p>
      </div>

      {/* Create link card */}
      <div className="w-full max-w-lg bg-bg-secondary border border-border rounded-xl p-6 mb-8">
        <h3 className="text-lg font-semibold text-text-primary mb-4">
          Create your first short link
        </h3>
        <form onSubmit={handleSubmit} className="flex gap-3">
          <Input
            placeholder="Paste a long URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            icon={<Link2 size={18} />}
            className="flex-1"
          />
          <Button type="submit" disabled={!url.trim()}>
            <Link2 size={18} />
          </Button>
          <Button type="button" variant="secondary" disabled>
            <QrCode size={18} />
          </Button>
        </form>
      </div>

      {/* Quick actions */}
      <div className="w-full max-w-lg space-y-3">
        <button
          disabled
          className="w-full p-4 bg-bg-secondary border border-border rounded-xl flex items-center justify-between opacity-60 cursor-not-allowed"
        >
          <div className="flex items-center gap-3">
            <Globe size={20} className="text-text-tertiary" />
            <span className="text-text-secondary">Link a custom domain</span>
          </div>
          <Badge variant="pro">Coming soon</Badge>
        </button>

        <a
          href="mailto:support@shorty.vercel.app"
          className="w-full p-4 bg-bg-secondary border border-border rounded-xl flex items-center gap-3 hover:border-border/80 transition-colors"
        >
          <HelpCircle size={20} className="text-text-tertiary" />
          <span className="text-text-secondary">Help</span>
        </a>
      </div>
    </div>
  );
}
