import Link from "next/link";
import { Rocket, X } from "lucide-react";

interface UpgradeBannerProps {
  onDismiss?: () => void;
}

export function UpgradeBanner({ onDismiss }: UpgradeBannerProps) {
  return (
    <div className="bg-gradient-to-r from-accent-primary/20 to-accent-secondary/20 border-b border-accent-primary/30">
      <div className="container mx-auto px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm">
          <Rocket size={16} className="text-accent-primary" />
          <span className="text-text-primary">
            <strong>Go Pro</strong> — unlimited links, no ads, full analytics.
          </span>
          <Link
            href="/pricing"
            className="text-accent-primary hover:text-accent-secondary font-medium underline"
          >
            Upgrade
          </Link>
        </div>
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="p-1 text-text-tertiary hover:text-text-primary"
          >
            <X size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
