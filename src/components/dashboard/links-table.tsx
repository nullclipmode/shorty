"use client";

import type { Link } from "@/types";
import { formatDate, getDomainFromUrl, formatNumber } from "@/lib/utils";
import { Copy, ExternalLink, Trash2, BarChart2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "@/components/ui/toast";
import NextLink from "next/link";

interface LinksTableProps {
  links: Link[];
  onDelete: (id: string) => void;
}

export function LinksTable({ links, onDelete }: LinksTableProps) {
  const handleCopy = (shortCode: string) => {
    navigator.clipboard.writeText(`https://shorty.vercel.app/r/${shortCode}`);
    toast("Copied to clipboard!", "success");
  };

  if (links.length === 0) {
    return null;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-3 px-4 text-sm font-medium text-text-secondary">
              Short Link
            </th>
            <th className="text-left py-3 px-4 text-sm font-medium text-text-secondary hidden md:table-cell">
              Destination
            </th>
            <th className="text-right py-3 px-4 text-sm font-medium text-text-secondary">
              Clicks
            </th>
            <th className="text-right py-3 px-4 text-sm font-medium text-text-secondary hidden sm:table-cell">
              Created
            </th>
            <th className="text-right py-3 px-4 text-sm font-medium text-text-secondary">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {links.map((link) => (
            <tr
              key={link.id}
              className="border-b border-border/50 hover:bg-bg-secondary/50 transition-colors"
            >
              <td className="py-4 px-4">
                <NextLink
                  href={`/links/${link.id}`}
                  className="group block"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-bg-tertiary flex items-center justify-center shrink-0">
                      <span className="text-xs text-text-tertiary">
                        {getDomainFromUrl(link.destination_url).charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <p className="text-accent-primary font-medium group-hover:underline">
                        shorty.vercel.app/r/{link.short_code}
                      </p>
                      {link.title && (
                        <p className="text-sm text-text-tertiary truncate max-w-[200px]">
                          {link.title}
                        </p>
                      )}
                    </div>
                  </div>
                </NextLink>
              </td>
              <td className="py-4 px-4 hidden md:table-cell">
                <a
                  href={link.destination_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-secondary hover:text-text-primary text-sm truncate max-w-[300px] block"
                >
                  {getDomainFromUrl(link.destination_url)}
                </a>
              </td>
              <td className="py-4 px-4 text-right">
                <div className="flex items-center justify-end gap-1">
                  <BarChart2 size={14} className="text-text-tertiary" />
                  <span className="text-text-primary font-medium">
                    {formatNumber(link.clicks)}
                  </span>
                </div>
              </td>
              <td className="py-4 px-4 text-right hidden sm:table-cell">
                <span className="text-sm text-text-secondary">
                  {formatDate(link.created_at)}
                </span>
              </td>
              <td className="py-4 px-4">
                <div className="flex items-center justify-end gap-1">
                  <button
                    onClick={() => handleCopy(link.short_code)}
                    className="p-2 text-text-tertiary hover:text-text-primary hover:bg-bg-tertiary rounded-md transition-colors"
                    title="Copy link"
                  >
                    <Copy size={16} />
                  </button>
                  <a
                    href={link.destination_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-text-tertiary hover:text-text-primary hover:bg-bg-tertiary rounded-md transition-colors"
                    title="Open destination"
                  >
                    <ExternalLink size={16} />
                  </a>
                  <button
                    onClick={() => onDelete(link.id)}
                    className="p-2 text-text-tertiary hover:text-error hover:bg-error/10 rounded-md transition-colors"
                    title="Delete link"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
