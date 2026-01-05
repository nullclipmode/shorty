"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import {
  DashboardNavbar,
  UpgradeBanner,
  EmptyState,
  LinksTable,
  DashboardHeader,
} from "@/components/dashboard";
import { CreateLinkModal } from "@/components/dashboard/create-link-modal";
import { ToastProvider, toast } from "@/components/ui/toast";
import type { User, Link } from "@/types";
import { generateShortCode } from "@/lib/utils";

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [links, setLinks] = useState<Link[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [sortBy, setSortBy] = useState("latest");
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [showUpgradeBanner, setShowUpgradeBanner] = useState(true);

  const supabase = createClient();

  useEffect(() => {
    async function loadData() {
      // Get current user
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

      // Get user's links
      const { data: linksData } = await supabase
        .from("links")
        .select("*")
        .eq("user_id", authUser.id)
        .order("created_at", { ascending: false });

      if (linksData) {
        setLinks(linksData as Link[]);
      }

      setIsLoading(false);
    }

    loadData();
  }, []);

  const sortedLinks = [...links].sort((a, b) => {
    switch (sortBy) {
      case "oldest":
        return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
      case "most_clicks":
        return b.clicks - a.clicks;
      case "least_clicks":
        return a.clicks - b.clicks;
      default:
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    }
  });

  const totalClicks = links.reduce((sum, link) => sum + link.clicks, 0);
  const isPro = user?.plan === "pro";

  const handleCreateLink = async (data: {
    destination_url: string;
    custom_back_half?: string;
    title?: string;
  }) => {
    const {
      data: { user: authUser },
    } = await supabase.auth.getUser();

    if (!authUser) return;

    // Generate unique short code
    let shortCode = data.custom_back_half || generateShortCode();
    let attempts = 0;
    const maxAttempts = 5;

    while (attempts < maxAttempts) {
      const { data: existing } = await supabase
        .from("links")
        .select("id")
        .eq("short_code", shortCode)
        .single();

      if (!existing) break;
      shortCode = generateShortCode();
      attempts++;
    }

    const { data: newLink, error } = await supabase
      .from("links")
      .insert({
        user_id: authUser.id,
        short_code: shortCode,
        destination_url: data.destination_url,
        title: data.title,
      })
      .select()
      .single();

    if (error) throw error;

    setLinks([newLink as Link, ...links]);
    toast("Link created successfully!", "success");
  };

  const handleDeleteLink = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this link? This action cannot be undone."
    );

    if (!confirmed) return;

    const { error } = await supabase.from("links").delete().eq("id", id);

    if (error) {
      toast("Failed to delete link", "error");
      return;
    }

    setLinks(links.filter((link) => link.id !== id));
    toast("Link deleted", "success");
  };

  const handleQuickCreate = (url: string) => {
    setIsModalOpen(true);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-accent-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <ToastProvider>
      <div className="min-h-screen bg-bg-primary">
        {/* Upgrade banner for free users */}
        {!isPro && showUpgradeBanner && (
          <UpgradeBanner onDismiss={() => setShowUpgradeBanner(false)} />
        )}

        <DashboardNavbar user={user} linkCount={links.length} />

        <main className="container mx-auto px-4 py-6">
          {links.length === 0 ? (
            <EmptyState onCreateLink={handleQuickCreate} />
          ) : (
            <>
              <DashboardHeader
                totalClicks={totalClicks}
                onNewLink={() => setIsModalOpen(true)}
                sortBy={sortBy}
                onSortChange={setSortBy}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
              />
              <LinksTable links={sortedLinks} onDelete={handleDeleteLink} />
            </>
          )}
        </main>

        <CreateLinkModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleCreateLink}
          isPro={isPro}
          linkCount={links.length}
        />
      </div>
    </ToastProvider>
  );
}
