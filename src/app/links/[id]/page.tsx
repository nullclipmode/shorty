"use client";

import { useState, useEffect, use } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button, Input, Badge, Card } from "@/components/ui";
import { DashboardNavbar } from "@/components/dashboard";
import { ToastProvider, toast } from "@/components/ui/toast";
import type { User, Link } from "@/types";
import {
  ArrowLeft,
  Copy,
  Lock,
  Star,
  Globe,
  Download,
  ChevronDown,
  ChevronUp,
  Mail,
  Linkedin,
  Facebook,
  Twitter,
} from "lucide-react";
import NextLink from "next/link";
import { formatDate, getDomainFromUrl } from "@/lib/utils";
import QRCode from "qrcode";

export default function LinkDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [user, setUser] = useState<User | null>(null);
  const [link, setLink] = useState<Link | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [qrCodeUrl, setQrCodeUrl] = useState<string>("");
  const [utmExpanded, setUtmExpanded] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const [utmParams, setUtmParams] = useState({
    source: "",
    medium: "",
    campaign: "",
    term: "",
    content: "",
  });

  const supabase = createClient();
  const shortUrl = link ? `https://shorty.vercel.app/r/${link.short_code}` : "";

  useEffect(() => {
    async function loadData() {
      const {
        data: { user: authUser },
      } = await supabase.auth.getUser();

      if (!authUser) {
        window.location.href = "/login";
        return;
      }

      // Get user profile
      const { data: profile } = await supabase
        .from("users")
        .select("*")
        .eq("id", authUser.id)
        .single();

      if (profile) {
        setUser(profile as User);
      }

      // Get link details
      const { data: linkData } = await supabase
        .from("links")
        .select("*")
        .eq("id", id)
        .eq("user_id", authUser.id)
        .single();

      if (linkData) {
        setLink(linkData as Link);
        setUtmParams({
          source: linkData.utm_source || "",
          medium: linkData.utm_medium || "",
          campaign: linkData.utm_campaign || "",
          term: linkData.utm_term || "",
          content: linkData.utm_content || "",
        });

        // Generate QR code
        const qr = await QRCode.toDataURL(
          `https://shorty.vercel.app/r/${linkData.short_code}`,
          {
            width: 200,
            margin: 2,
            color: {
              dark: "#1A1A2E",
              light: "#FFFFFF",
            },
          }
        );
        setQrCodeUrl(qr);
      }

      setIsLoading(false);
    }

    loadData();
  }, [id]);

  const handleCopy = () => {
    navigator.clipboard.writeText(shortUrl);
    toast("Copied to clipboard!", "success");
  };

  const handleSaveUtm = async () => {
    if (!link) return;

    setIsSaving(true);
    const { error } = await supabase
      .from("links")
      .update({
        utm_source: utmParams.source || null,
        utm_medium: utmParams.medium || null,
        utm_campaign: utmParams.campaign || null,
        utm_term: utmParams.term || null,
        utm_content: utmParams.content || null,
      })
      .eq("id", link.id);

    setIsSaving(false);

    if (error) {
      toast("Failed to save UTM parameters", "error");
    } else {
      toast("UTM parameters saved!", "success");
    }
  };

  const handleDownloadQR = () => {
    if (!qrCodeUrl) return;

    const a = document.createElement("a");
    a.href = qrCodeUrl;
    a.download = `shorty-qr-${link?.short_code}.png`;
    a.click();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-accent-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!user || !link) {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center">
        <p className="text-text-secondary">Link not found</p>
      </div>
    );
  }

  const isPro = user.plan === "pro";

  return (
    <ToastProvider>
      <div className="min-h-screen bg-bg-primary">
        <DashboardNavbar user={user} linkCount={0} />

        <main className="container mx-auto px-4 py-6">
          {/* Header */}
          <div className="mb-6">
            <NextLink
              href="/dashboard"
              className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary mb-4"
            >
              <ArrowLeft size={16} />
              Back to dashboard
            </NextLink>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-xl font-semibold text-accent-primary">
                    shorty.vercel.app/r/{link.short_code}
                  </h1>
                  <button
                    onClick={handleCopy}
                    className="p-1.5 text-text-tertiary hover:text-text-primary hover:bg-bg-secondary rounded-md"
                  >
                    <Copy size={16} />
                  </button>
                  <button className="p-1.5 text-text-tertiary hover:text-text-primary hover:bg-bg-secondary rounded-md">
                    <Lock size={16} />
                  </button>
                  <button className="p-1.5 text-text-tertiary hover:text-warning hover:bg-warning/10 rounded-md">
                    <Star size={16} />
                  </button>
                </div>
                <p className="text-sm text-text-secondary mt-1 truncate max-w-md">
                  {link.destination_url}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-text-secondary">
                  {formatDate(link.created_at)}
                </p>
                {link.title && (
                  <p className="text-sm text-text-primary">{link.title}</p>
                )}
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left column - Settings */}
            <div className="lg:col-span-2 space-y-6">
              {/* UTM Builder */}
              <Card>
                <button
                  onClick={() => setUtmExpanded(!utmExpanded)}
                  className="w-full flex items-center justify-between"
                >
                  <h2 className="text-lg font-semibold text-text-primary">
                    UTM Builder
                  </h2>
                  {utmExpanded ? (
                    <ChevronUp size={20} className="text-text-tertiary" />
                  ) : (
                    <ChevronDown size={20} className="text-text-tertiary" />
                  )}
                </button>

                {utmExpanded && (
                  <div className="mt-4">
                    <p className="text-sm text-text-secondary mb-4">
                      UTM tags help you track where clicks come from. See which
                      campaigns perform best.
                    </p>

                    <div className="grid md:grid-cols-2 gap-4">
                      <Input
                        label="Source"
                        placeholder="e.g. twitter, newsletter"
                        value={utmParams.source}
                        onChange={(e) =>
                          setUtmParams({ ...utmParams, source: e.target.value })
                        }
                      />
                      <Input
                        label="Medium"
                        placeholder="e.g. social, email"
                        value={utmParams.medium}
                        onChange={(e) =>
                          setUtmParams({ ...utmParams, medium: e.target.value })
                        }
                      />
                      <Input
                        label="Campaign"
                        placeholder="e.g. summer-sale"
                        value={utmParams.campaign}
                        onChange={(e) =>
                          setUtmParams({
                            ...utmParams,
                            campaign: e.target.value,
                          })
                        }
                      />
                      <Input
                        label="Term"
                        placeholder="e.g. paid keywords"
                        value={utmParams.term}
                        onChange={(e) =>
                          setUtmParams({ ...utmParams, term: e.target.value })
                        }
                      />
                      <Input
                        label="Content"
                        placeholder="e.g. header-link"
                        value={utmParams.content}
                        onChange={(e) =>
                          setUtmParams({
                            ...utmParams,
                            content: e.target.value,
                          })
                        }
                      />
                    </div>

                    <div className="mt-4">
                      <Button
                        onClick={handleSaveUtm}
                        isLoading={isSaving}
                        size="sm"
                      >
                        Save UTM
                      </Button>
                    </div>
                  </div>
                )}
              </Card>

              {/* Pro features (collapsed) */}
              <Card className="opacity-60">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-text-secondary">Traffic routing</span>
                    <Badge variant="pro">Pro</Badge>
                  </div>
                  <ChevronDown size={20} className="text-text-tertiary" />
                </div>
              </Card>

              <Card className="opacity-60">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-text-secondary">Deep links</span>
                    <Badge variant="pro">Pro</Badge>
                  </div>
                  <ChevronDown size={20} className="text-text-tertiary" />
                </div>
              </Card>
            </div>

            {/* Right column - Preview & QR */}
            <div className="space-y-6">
              {/* Link Preview */}
              <Card>
                <h3 className="text-sm font-medium text-text-secondary mb-3">
                  Link Preview
                </h3>
                <div className="bg-bg-tertiary rounded-lg overflow-hidden">
                  {link.og_image ? (
                    <img
                      src={link.og_image}
                      alt="Preview"
                      className="w-full aspect-video object-cover"
                    />
                  ) : (
                    <div className="aspect-video flex items-center justify-center">
                      <Globe className="text-text-tertiary" size={32} />
                    </div>
                  )}
                  <div className="p-3">
                    <p className="font-medium text-text-primary truncate">
                      {link.title || getDomainFromUrl(link.destination_url)}
                    </p>
                    {link.description && (
                      <p className="text-sm text-text-secondary truncate mt-1">
                        {link.description}
                      </p>
                    )}
                  </div>
                </div>
              </Card>

              {/* QR Code */}
              <Card>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-medium text-text-secondary">
                    QR Code
                  </h3>
                  <button
                    onClick={handleDownloadQR}
                    className="p-1.5 text-text-tertiary hover:text-text-primary hover:bg-bg-tertiary rounded-md"
                  >
                    <Download size={16} />
                  </button>
                </div>
                <div className="bg-white rounded-lg p-4 flex items-center justify-center">
                  {qrCodeUrl && (
                    <img src={qrCodeUrl} alt="QR Code" className="w-32 h-32" />
                  )}
                </div>
              </Card>

              {/* Share */}
              <Card>
                <h3 className="text-sm font-medium text-text-secondary mb-3">
                  Share with
                </h3>
                <div className="flex gap-2">
                  <a
                    href={`mailto:?subject=Check this out&body=${shortUrl}`}
                    className="flex-1 p-3 bg-bg-tertiary rounded-lg flex items-center justify-center hover:bg-border transition-colors"
                  >
                    <Mail size={20} className="text-text-secondary" />
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shortUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 p-3 bg-bg-tertiary rounded-lg flex items-center justify-center hover:bg-border transition-colors"
                  >
                    <Linkedin size={20} className="text-text-secondary" />
                  </a>
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shortUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 p-3 bg-bg-tertiary rounded-lg flex items-center justify-center hover:bg-border transition-colors"
                  >
                    <Facebook size={20} className="text-text-secondary" />
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shortUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 p-3 bg-bg-tertiary rounded-lg flex items-center justify-center hover:bg-border transition-colors"
                  >
                    <Twitter size={20} className="text-text-secondary" />
                  </a>
                </div>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </ToastProvider>
  );
}
