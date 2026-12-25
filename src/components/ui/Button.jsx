/**
 * Button - Flat token button with shadcn-style variants.
 * No gradients and no glow: one green primary, quiet ghost/outline siblings.
 */
"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

const buttonVariants = {
  variant: {
    default: "bg-accent text-accent-foreground hover:bg-accent-hover",
    destructive: "bg-destructive/90 text-destructive-foreground hover:bg-destructive",
    outline: "border border-rule bg-transparent text-ink hover:border-ink-faint hover:bg-ink/5",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
    ghost: "text-ink-muted hover:bg-ink/5 hover:text-ink",
    link: "text-accent-soft underline-offset-4 hover:underline",
  },
  size: {
    default: "h-9 px-4 py-2",
    sm: "h-8 px-3 text-xs",
    lg: "h-11 px-6",
    icon: "h-9 w-9",
  },
};

const Button = React.forwardRef(
  ({ className, variant = "default", size = "default", children, ...props }, ref) => {
    const baseClasses =
      "inline-flex items-center justify-center whitespace-nowrap rounded-sm text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50";

    return (
      <button
        className={cn(
          baseClasses,
          buttonVariants.variant[variant],
          buttonVariants.size[size],
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button };
