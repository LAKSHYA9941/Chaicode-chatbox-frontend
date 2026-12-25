"use client";
import Link from "next/link";
import { BrandMark } from "../brand/BrandMark";
import { brand } from "@/config/brand";

export function LandingNav() {
  return (
    <header className="relative z-10 border-b border-rule">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2.5 text-ink">
          <BrandMark className="h-5 w-5 text-accent-soft" />
          <span className="font-display text-lg font-medium tracking-tight">{brand.name}</span>
        </Link>
        <nav className="flex items-center gap-6">
          <Link
            href="/Login"
            className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted transition-colors hover:text-ink"
          >
            Sign In
          </Link>
          <Link
            href="/Login"
            className="border border-accent bg-accent px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-accent-foreground transition-colors hover:bg-accent-hover"
          >
            Get Started
          </Link>
        </nav>
      </div>
    </header>
  );
}
