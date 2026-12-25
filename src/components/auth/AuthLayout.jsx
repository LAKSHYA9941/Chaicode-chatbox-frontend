/**
 * AuthLayout - Two-column quiet sheet layout for sign in / sign up.
 * Asymmetric: editorial note on the left, form on the right.
 */
"use client";
import Link from "next/link";
import { AppShell } from "../layout/AppShell";
import { BrandMark } from "../brand/BrandMark";
import { brand } from "@/config/brand";

export function AuthLayout({ children }) {
  return (
    <AppShell>
      <div className="mx-auto grid min-h-screen max-w-6xl lg:grid-cols-12">
        <aside className="hidden flex-col justify-between border-r border-rule px-10 py-12 lg:col-span-5 lg:flex">
          <Link href="/" className="flex items-center gap-2.5 text-ink">
            <BrandMark className="h-5 w-5 text-accent-soft" />
            <span className="font-display text-lg font-medium tracking-tight">{brand.name}</span>
          </Link>

          <div>
            <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-brass">
              <span className="h-px w-6 bg-brass" aria-hidden="true" />
              Study room
            </p>
            <p className="mt-6 max-w-sm font-display text-4xl leading-[1.15] text-ink">
              A quiet place to ask your textbook questions.
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-muted">
              Answers come from your course material, with the chapter noted underneath.
            </p>
          </div>

          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-faint">
            Read slowly. Ask often.
          </p>
        </aside>

        <main className="flex items-center justify-center px-6 py-14 lg:col-span-7 lg:px-14">
          <div className="w-full max-w-md">{children}</div>
        </main>
      </div>
    </AppShell>
  );
}
