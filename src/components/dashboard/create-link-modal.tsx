"use client";

import { useState, useEffect } from "react";
import { Modal, Button, Input, Toggle, Badge } from "@/components/ui";
import { Globe, Shuffle, Check, Link2 } from "lucide-react";
import { isValidUrl, generateShortCode, getDomainFromUrl } from "@/lib/utils";
import type { OGData } from "@/types";

interface CreateLinkModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: {
    destination_url: string;
    custom_back_half?: string;
    title?: string;
  }) => Promise<void>;
  isPro: boolean;
  linkCount: number;
}

export function CreateLinkModal({
  isOpen,
  onClose,
  onSubmit,
  isPro,
  linkCount,
}: CreateLinkModalProps) {
  const [url, setUrl] = useState("");
  const [customBackHalf, setCustomBackHalf] = useState("");
  const [generatedCode, setGeneratedCode] = useState("");
  const [title, setTitle] = useState("");
  const [copyOnCreate, setCopyOnCreate] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [isFetchingOG, setIsFetchingOG] = useState(false);
  const [ogData, setOgData] = useState<OGData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const atLimit = !isPro && linkCount >= 10;
  const shortCode = isPro && customBackHalf ? customBackHalf : generatedCode;
  const shortUrl = `shorty.vercel.app/r/${shortCode}`;

  useEffect(() => {
    if (isOpen) {
      setGeneratedCode(generateShortCode());
    }
  }, [isOpen]);

  useEffect(() => {
    const fetchOGData = async () => {
      if (!url || !isValidUrl(url)) {
        setOgData(null);
        return;
      }

      setIsFetchingOG(true);
      try {
        const response = await fetch(`/api/og?url=${encodeURIComponent(url)}`);
        if (response.ok) {
          const data = await response.json();
          setOgData(data);
          if (data.title && !title) {
            setTitle(data.title);
          }
        }
      } catch {
        // OG fetch failed, use fallback
        setOgData({
          title: getDomainFromUrl(url),
          description: null,
          image: null,
          siteName: null,
          url: url,
        });
      } finally {
        setIsFetchingOG(false);
      }
    };

    const debounce = setTimeout(fetchOGData, 500);
    return () => clearTimeout(debounce);
  }, [url]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url || !isValidUrl(url)) {
      setError("Please enter a valid URL");
      return;
    }

    if (atLimit) {
      setError("You've reached the free plan limit. Upgrade to create more links.");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      await onSubmit({
        destination_url: url,
        custom_back_half: isPro && customBackHalf ? customBackHalf : undefined,
        title: title || undefined,
      });

      if (copyOnCreate) {
        navigator.clipboard.writeText(`https://${shortUrl}`);
      }

      // Reset form
      setUrl("");
      setCustomBackHalf("");
      setTitle("");
      setOgData(null);
      onClose();
    } catch {
      setError("Failed to create link. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRandomize = () => {
    setGeneratedCode(generateShortCode());
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} className="max-w-2xl">
      <form onSubmit={handleSubmit}>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-accent-primary/20 flex items-center justify-center">
            <Globe className="text-accent-primary" size={20} />
          </div>
          <h2 className="text-xl font-semibold text-text-primary">
            Shorten a link
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Left column - Form */}
          <div className="space-y-4">
            <Input
              label="Destination URL"
              placeholder="Paste your long URL"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              icon={<Link2 size={18} />}
              error={url && !isValidUrl(url) ? "Invalid URL format" : undefined}
            />

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1.5">
                Domain
              </label>
              <div className="h-10 px-3 bg-bg-tertiary border border-border rounded-lg flex items-center text-text-tertiary">
                shorty.vercel.app
              </div>
            </div>

            <div className="flex gap-2">
              <Input
                label="Back-half"
                placeholder={isPro ? "custom-name" : "custom-name (Pro)"}
                value={isPro ? customBackHalf : ""}
                onChange={(e) => setCustomBackHalf(e.target.value)}
                disabled={!isPro}
                className="flex-1"
              />
              <div className="flex items-end">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={handleRandomize}
                  className="h-10"
                >
                  <Shuffle size={16} />
                </Button>
              </div>
            </div>

            <Input
              label="Title (optional)"
              placeholder="Link title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            {/* Link preview info */}
            <div className="p-3 bg-bg-tertiary rounded-lg space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-text-secondary">Short link</span>
                <span className="text-accent-primary font-medium">{shortUrl}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Characters</span>
                <span className="text-text-primary flex items-center gap-1">
                  {shortCode.length}
                  <Check size={14} className="text-success" />
                </span>
              </div>
            </div>

            <Toggle
              checked={copyOnCreate}
              onChange={setCopyOnCreate}
              label="Copy to clipboard"
            />
          </div>

          {/* Right column - Preview */}
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1.5">
              Link Preview
            </label>
            <div className="bg-bg-tertiary border border-border rounded-lg overflow-hidden">
              {isFetchingOG ? (
                <div className="aspect-video flex items-center justify-center">
                  <div className="animate-spin w-6 h-6 border-2 border-accent-primary border-t-transparent rounded-full" />
                </div>
              ) : ogData?.image ? (
                <img
                  src={ogData.image}
                  alt="Link preview"
                  className="w-full aspect-video object-cover"
                />
              ) : (
                <div className="aspect-video flex items-center justify-center bg-bg-secondary">
                  <Globe className="text-text-tertiary" size={32} />
                </div>
              )}
              <div className="p-3">
                <p className="font-medium text-text-primary truncate">
                  {ogData?.title || title || "Link title"}
                </p>
                {ogData?.description && (
                  <p className="text-sm text-text-secondary truncate mt-1">
                    {ogData.description}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Usage warning */}
        {!isPro && (
          <div className="mt-4 p-3 bg-warning/10 border border-warning/20 rounded-lg flex items-center justify-between">
            <span className="text-sm text-text-secondary">
              {linkCount}/10 links used
            </span>
            {atLimit && (
              <Badge variant="warning">Limit reached</Badge>
            )}
          </div>
        )}

        {error && (
          <div className="mt-4 p-3 bg-error/10 border border-error/20 rounded-lg text-sm text-error">
            {error}
          </div>
        )}

        <div className="mt-6 flex justify-end gap-3">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            isLoading={isLoading}
            disabled={!url || !isValidUrl(url) || atLimit}
          >
            Create link
          </Button>
        </div>
      </form>
    </Modal>
  );
}
