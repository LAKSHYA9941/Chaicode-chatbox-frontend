/* prompt-kit code-block (vendored from prompt-kit.com registry, JS port, reading-room theme) */
"use client";

import { cn } from "@/lib/utils";
import React, { useEffect, useState } from "react";
import { codeToHtml } from "shiki";

const CODE_THEME = "vesper";

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function CodeBlock({ children, className, ...props }) {
  return (
    <div
      className={cn(
        "not-prose my-4 flex w-full flex-col overflow-clip rounded-sm border border-rule",
        "bg-surface-sunken text-ink",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

function CodeBlockCode({ code, language = "plaintext", theme = CODE_THEME, className, ...props }) {
  const [highlightedHtml, setHighlightedHtml] = useState(null);

  useEffect(() => {
    let active = true;
    async function highlight() {
      if (!code) {
        setHighlightedHtml("<pre><code></code></pre>");
        return;
      }
      try {
        const html = await codeToHtml(code, { lang: language || "plaintext", theme });
        if (active) setHighlightedHtml(html);
      } catch {
        if (active) {
          setHighlightedHtml(`<pre><code>${escapeHtml(code)}</code></pre>`);
        }
      }
    }
    highlight();
    return () => {
      active = false;
    };
  }, [code, language, theme]);

  const classNames = cn(
    "w-full overflow-x-auto text-[13px] [&>pre]:px-4 [&>pre]:py-4",
    className
  );

  return highlightedHtml ? (
    <div
      className={classNames}
      dangerouslySetInnerHTML={{ __html: highlightedHtml }}
      {...props}
    />
  ) : (
    <div className={classNames} {...props}>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}

function CodeBlockGroup({ children, className, ...props }) {
  return (
    <div className={cn("flex items-center justify-between", className)} {...props}>
      {children}
    </div>
  );
}

export { CodeBlockGroup, CodeBlockCode, CodeBlock };
