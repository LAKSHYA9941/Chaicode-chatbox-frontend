/**
 * Sidebar Component - Course list rail.
 * Flat sunken surface, active course marked by a green left rule.
 */
"use client";
import React from "react";
import { cn } from "@/lib/utils";
import { Button } from "../ui/Button";
import { ChevronLeft } from "lucide-react";

export const Sidebar = ({
  isOpen,
  onToggle,
  courses,
  selectedCourse,
  onCourseSelect,
  className,
}) => {
  return (
    <aside
      className={cn(
        "flex shrink-0 flex-col overflow-hidden border-r border-rule bg-surface-sunken transition-[width] duration-200",
        isOpen ? "w-72" : "w-0",
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-rule px-5 py-3.5">
        <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-faint">
          Courses
        </h2>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Collapse sidebar"
          onClick={onToggle}
          className="h-8 w-8 lg:hidden"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto p-3">
        {courses.map((course) => {
          const active = selectedCourse?.id === course.id;
          return (
            <button
              key={course.id}
              type="button"
              onClick={() => onCourseSelect(course)}
              aria-current={active ? "true" : undefined}
              className={cn(
                "flex w-full items-center gap-3 border-l-2 px-3 py-2.5 text-left text-sm transition-colors",
                active
                  ? "border-accent bg-accent-quiet text-ink"
                  : "border-transparent text-ink-muted hover:bg-ink/5 hover:text-ink"
              )}
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center">
                {course.icon}
              </span>
              <span className="truncate font-medium">{course.name}</span>
            </button>
          );
        })}
      </nav>

      <p className="border-t border-rule px-5 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-faint">
        {courses.length} {courses.length === 1 ? "course" : "courses"}
      </p>
    </aside>
  );
};
