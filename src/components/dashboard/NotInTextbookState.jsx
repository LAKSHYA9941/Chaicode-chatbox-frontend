"use client";
import React from "react";
import { BookOpen } from "lucide-react";

export function NotInTextbookState({ message }) {
  return (
    <div
      data-state="not-found"
      className="message-appear border-l-2 border-brass/60 bg-surface-raised/60 px-4 py-3"
    >
      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-brass">
        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Not in the textbook</span>
      </div>
      <p className="mt-1.5 text-sm leading-relaxed text-ink">
        {message.text || "This was not found in the textbook. Please try rephrasing your question or pick a chapter."}
      </p>
    </div>
  );
}
