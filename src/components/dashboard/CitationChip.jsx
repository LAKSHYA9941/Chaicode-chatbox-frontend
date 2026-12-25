"use client";
import React from "react";
import { BookOpen, ChevronDown } from "lucide-react";

export function CitationChip({ citation }) {
  if (!citation?.label) return null;

  const label = citation.detail
    ? `${citation.label} — ${citation.detail}`
    : citation.label;

  return (
    <details className="group inline-block max-w-full align-top">
      <summary className="inline-flex cursor-pointer list-none items-center gap-2 border border-rule px-2.5 py-1 font-mono text-[11px] tracking-[0.02em] text-ink-muted transition-colors hover:border-ink-faint hover:text-ink [&::-webkit-details-marker]:hidden">
        <BookOpen className="h-3 w-3 text-brass" aria-hidden="true" />
        <span>{label}</span>
        {citation.excerpt && (
          <ChevronDown
            className="h-3 w-3 transition-transform group-open:rotate-180"
            aria-hidden="true"
          />
        )}
      </summary>
      {citation.excerpt && (
        <p className="mt-2 max-w-xl border-l border-rule pl-3 text-xs leading-relaxed text-ink-faint">
          {citation.excerpt}
        </p>
      )}
    </details>
  );
}
