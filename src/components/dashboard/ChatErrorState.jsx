"use client";
import React from "react";
import { AlertCircle, Timer } from "lucide-react";

function resolveErrorState(message) {
  const status = message?.meta?.status;
  const reason = message?.meta?.reason || "";

  if (status === 429) {
    return {
      kind: "rate-limit",
      label: "Daily limit reached",
      body: reason || "You have used all questions for today. Come back tomorrow.",
      Icon: Timer,
      tone: "border-brass/60",
      labelTone: "text-brass",
    };
  }

  if (status === 503) {
    return {
      kind: "unavailable",
      label: "Tutor unavailable",
      body: "The study service is not available right now. Please try again in a moment.",
      Icon: AlertCircle,
      tone: "border-destructive/70",
      labelTone: "text-destructive",
    };
  }

  return {
    kind: "generic",
    label: "Something went wrong",
    body: "Your question did not reach the tutor. Please try again.",
    Icon: AlertCircle,
    tone: "border-destructive/70",
    labelTone: "text-destructive",
  };
}

export function ChatErrorState({ message }) {
  const { kind, label, body, Icon, tone, labelTone } = resolveErrorState(message);

  return (
    <div
      role="alert"
      data-state={kind}
      className={`message-appear border-l-2 ${tone} bg-surface-raised/60 px-4 py-3`}
    >
      <div className={`flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] ${labelTone}`}>
        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{label}</span>
      </div>
      <p className="mt-1.5 text-sm leading-relaxed text-ink">{body}</p>
    </div>
  );
}
