/**
 * FloatingInput - Label + underline Input + inline error.
 * Label sits above the field in mono caps (sign-in-sheet style).
 */
"use client";
import * as React from "react";
import { cn } from "@/lib/utils";
import { Input } from "./Input";

const FloatingInput = React.forwardRef(
  (
    {
      className,
      type = "text",
      label,
      id,
      error,
      containerClassName,
      labelClassName,
      ...props
    },
    ref
  ) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className={cn("flex flex-col gap-1.5", containerClassName)}>
        {label && (
          <label
            htmlFor={inputId}
            className={cn(
              "font-mono text-[10px] uppercase tracking-[0.18em] text-ink-faint",
              labelClassName
            )}
          >
            {label}
          </label>
        )}
        <Input
          type={type}
          id={inputId}
          ref={ref}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          placeholder={props.placeholder ?? label ?? ""}
          className={cn(
            error && "border-destructive focus-visible:border-destructive",
            className
          )}
          {...props}
        />
        {error && (
          <p id={`${inputId}-error`} className="text-xs text-destructive">
            {error}
          </p>
        )}
      </div>
    );
  }
);
FloatingInput.displayName = "FloatingInput";

export { FloatingInput };
