"use client";
import React from "react";
import { BrandMark } from "../brand/BrandMark";

export function LoadingMessage({ className }) {
  return (
    <div className={className}>
      <div className="flex items-baseline gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-faint">
        <span>Answer</span>
        <span>reading</span>
      </div>
      <div className="mt-2 flex items-center gap-4">
        <BrandMark className="h-5 w-5 shrink-0 text-accent-soft" />
        <div className="flex items-center gap-1.5" aria-label="Loading answer">
          <span className="typing-dots h-1.5 w-1.5 rounded-full bg-accent-soft" />
          <span
            className="typing-dots h-1.5 w-1.5 rounded-full bg-accent-soft"
            style={{ animationDelay: "0.2s" }}
          />
          <span
            className="typing-dots h-1.5 w-1.5 rounded-full bg-accent-soft"
            style={{ animationDelay: "0.4s" }}
          />
        </div>
      </div>
    </div>
  );
}
