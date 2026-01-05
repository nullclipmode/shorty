"use client";

import { Button, Dropdown } from "@/components/ui";
import { Plus, BarChart2, Grid, List, Filter, Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface DashboardHeaderProps {
  totalClicks: number;
  onNewLink: () => void;
  sortBy: string;
  onSortChange: (value: string) => void;
  viewMode: "list" | "grid";
  onViewModeChange: (mode: "list" | "grid") => void;
}

const sortOptions = [
  { value: "latest", label: "Latest" },
  { value: "oldest", label: "Oldest" },
  { value: "most_clicks", label: "Most clicks" },
  { value: "least_clicks", label: "Least clicks" },
];

export function DashboardHeader({
  totalClicks,
  onNewLink,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
}: DashboardHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 border-b border-border">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-bg-secondary border border-border rounded-lg">
          <BarChart2 size={16} className="text-text-tertiary" />
          <span className="text-sm text-text-secondary">
            {totalClicks.toLocaleString()} total clicks
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* View mode toggle */}
        <div className="flex items-center bg-bg-secondary border border-border rounded-lg p-0.5">
          <button
            onClick={() => onViewModeChange("list")}
            className={cn(
              "p-1.5 rounded-md transition-colors",
              viewMode === "list"
                ? "bg-bg-tertiary text-text-primary"
                : "text-text-tertiary hover:text-text-secondary"
            )}
          >
            <List size={16} />
          </button>
          <button
            onClick={() => onViewModeChange("grid")}
            className={cn(
              "p-1.5 rounded-md transition-colors",
              viewMode === "grid"
                ? "bg-bg-tertiary text-text-primary"
                : "text-text-tertiary hover:text-text-secondary"
            )}
          >
            <Grid size={16} />
          </button>
        </div>

        {/* Sort dropdown */}
        <Dropdown
          options={sortOptions}
          value={sortBy}
          onChange={onSortChange}
          className="w-36"
        />

        {/* Filter button */}
        <button className="p-2 text-text-tertiary hover:text-text-secondary hover:bg-bg-secondary border border-border rounded-lg transition-colors">
          <Filter size={16} />
        </button>

        {/* Favorites button */}
        <button className="p-2 text-text-tertiary hover:text-text-secondary hover:bg-bg-secondary border border-border rounded-lg transition-colors">
          <Star size={16} />
        </button>

        {/* New link button */}
        <Button onClick={onNewLink} size="sm">
          <Plus size={16} />
          New link
        </Button>
      </div>
    </div>
  );
}
