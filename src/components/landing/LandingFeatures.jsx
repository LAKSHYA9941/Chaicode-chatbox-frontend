"use client";
import { Brain, MessageSquare, Shield } from "lucide-react";

const FEATURES = [
  {
    index: "01",
    icon: Brain,
    title: "Smart Learning",
    description:
      "Adaptive algorithms that learn your pace and style to provide the most effective content.",
  },
  {
    index: "02",
    icon: MessageSquare,
    title: "Instant Feedback",
    description:
      "Get real-time code analysis and suggestions to improve your coding standards instantly.",
  },
  {
    index: "03",
    icon: Shield,
    title: "Secure & Private",
    description:
      "Your code and data are encrypted and secure. Focus on learning, we handle the rest.",
  },
];

export function LandingFeatures() {
  return (
    <section className="border-t border-rule">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
          What you get
        </p>
        <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-10">
          {FEATURES.map(({ index, icon: Icon, title, description }) => (
            <article key={index} className="border-t border-rule pt-5">
              <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.18em] text-brass">
                <span>{index}</span>
                <Icon className="h-4 w-4 text-ink-faint" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-normal text-ink">{title}</h2>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-muted">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
