/**
 * AppShell - Quiet full-height page wrapper.
 * No decorative background: flat surface, token typography.
 */
"use client";
import React from "react";
import { cn } from "@/lib/utils";

export const AppShell = ({ children, className, ...props }) => {
  return (
    <div
      className={cn("relative min-h-screen bg-background text-foreground", className)}
      {...props}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
};
