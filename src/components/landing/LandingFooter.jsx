import { brand } from "@/config/brand";

export function LandingFooter() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-xs text-ink-faint md:flex-row md:items-center md:justify-between">
        <p className="font-mono uppercase tracking-[0.14em]">
          © 2024 {brand.name}. All rights reserved.
        </p>
        <nav className="flex gap-6 font-mono uppercase tracking-[0.14em]">
          <a href="#" className="transition-colors hover:text-ink">Privacy</a>
          <a href="#" className="transition-colors hover:text-ink">Terms</a>
          <a href="#" className="transition-colors hover:text-ink">Contact</a>
        </nav>
      </div>
    </footer>
  );
}
