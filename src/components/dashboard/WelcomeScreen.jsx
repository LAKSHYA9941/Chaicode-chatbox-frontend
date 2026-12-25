"use client";
import React from "react";

export default function WelcomeScreen({ selectedCourse, onExampleClick }) {
  const courseName = selectedCourse?.name || "your course";
  const examples = selectedCourse?.examples?.slice(0, 3) ?? [];

  return (
    <section className="py-8 lg:py-12">
      <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
        <span className="h-px w-8 bg-brass" aria-hidden="true" />
        {selectedCourse?.description || "Study companion"}
      </p>
      <h1 className="mt-6 max-w-2xl font-display text-4xl font-normal leading-[1.08] tracking-tight text-ink sm:text-5xl">
        Ask {courseName}, one chapter at a time.
      </h1>
      <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted">
        Type a question below. Answers come from your textbook, with the source
        noted underneath.
      </p>

      {examples.length > 0 && typeof onExampleClick === "function" && (
        <div className="mt-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-faint">
            Try one of these
          </p>
          <ul className="mt-3 border-t border-rule">
            {examples.map((example, index) => (
              <li key={example} className="border-b border-rule">
                <button
                  type="button"
                  onClick={() => onExampleClick(example)}
                  className="group flex w-full items-baseline gap-4 py-3.5 text-left text-[15px] leading-relaxed text-ink-muted transition-colors hover:text-ink"
                >
                  <span className="font-mono text-[11px] text-ink-faint group-hover:text-brass">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{example}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
