"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function LandingHero() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-20 pt-16 lg:pb-28 lg:pt-24">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
            <span className="h-px w-8 bg-brass" aria-hidden="true" />
            Next Generation AI Learning Assistant
          </p>
          <h1 className="mt-8 font-display text-5xl font-normal leading-[1.02] tracking-tight text-ink sm:text-6xl xl:text-7xl">
            Master Coding with
            <span className="mt-1 block text-accent-soft">Intelligent Assistance</span>
          </h1>
        </div>

        <div className="flex flex-col justify-end lg:col-span-5 lg:border-l lg:border-rule lg:pl-10">
          <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
            Experience a new way of learning. Our AI-powered platform adapts to your
            style, providing real-time feedback and personalized guidance to accelerate
            your growth.
          </p>
          <div className="mt-9">
            <Link
              href="/Login"
              className="inline-flex items-center gap-3 bg-accent px-6 py-3.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
            >
              Start Learning Now
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint">
            Textbook-grounded answers · Ask from any chapter
          </p>
        </div>
      </div>
    </section>
  );
}
