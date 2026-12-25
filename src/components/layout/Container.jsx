/**
 * Container - Responsive max-width wrapper.
 */
"use client";
import React from "react";
import { cn } from "@/lib/utils";

const SIZE_CLASSES = {
  sm: "max-w-3xl",
  default: "max-w-7xl",
  lg: "max-w-[1400px]",
  full: "max-w-full",
};

export const Container = ({ children, className, size = "default", ...props }) => {
  return (
    <div className={cn("mx-auto px-4 sm:px-6 lg:px-8", SIZE_CLASSES[size], className)} {...props}>
      {children}
    </div>
  );
};
