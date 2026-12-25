"use client";
import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "../ui/Button";
import { BrandMark } from "../brand/BrandMark";
import { brand } from "@/config/brand";
import { LogOut, Menu } from "lucide-react";
import { formatQuotaLabel } from "@/lib/quota";
import { getUserDisplayName } from "@/lib/displayName";

export const Navbar = ({
  user,
  onLogout,
  onSidebarToggle,
  isSidebarOpen,
  className,
  isSuperuser = false,
  onNavigateAdmin,
  onNavigateDashboard,
  quota,
}) => {
  const quotaLabel = formatQuotaLabel(quota);
  const lowQuota = quota?.limit && quota.remaining <= 2;

  return (
    <header
      className={cn(
        "flex items-center justify-between border-b border-rule bg-background px-5 py-3",
        className
      )}
    >
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={onSidebarToggle}
          aria-label={isSidebarOpen ? "Collapse sidebar" : "Open sidebar"}
        >
          <Menu className="h-4 w-4" />
        </Button>

        <Link href="/Dashboard" className="flex items-center gap-2.5 text-ink">
          <BrandMark className="h-4 w-4 text-accent-soft" />
          <span className="font-display text-base font-medium tracking-tight">
            {brand.name}
          </span>
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2.5 text-sm">
          <span className="hidden text-ink-muted sm:inline">Welcome,</span>
          <span className="font-medium text-ink">{getUserDisplayName(user)}</span>
          {quotaLabel && (
            <span
              className={cn(
                "ml-1 border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em]",
                lowQuota
                  ? "border-brass/60 text-brass"
                  : "border-rule text-ink-muted"
              )}
            >
              {quotaLabel}
            </span>
          )}
        </div>

        {isSuperuser && (
          <Button
            variant="outline"
            size="sm"
            className="hidden font-mono text-[11px] uppercase tracking-[0.16em] sm:inline-flex"
            onClick={onNavigateAdmin}
          >
            Admin
          </Button>
        )}

        {onNavigateDashboard && (
          <Button
            variant="outline"
            size="sm"
            className="hidden font-mono text-[11px] uppercase tracking-[0.16em] sm:inline-flex"
            onClick={onNavigateDashboard}
          >
            Dashboard
          </Button>
        )}

        <Button
          variant="ghost"
          size="icon"
          onClick={onLogout}
          title="Logout"
          aria-label="Logout"
        >
          <LogOut className="h-4 w-4" />
        </Button>
      </div>
    </header>
  );
};
