"use client";
import React, { useEffect } from "react";
import { BrandMark } from "../brand/BrandMark";
import { Message, MessageContent } from "../prompt-kit/message";
import { CitationChip } from "./CitationChip";
import { buildCitation } from "@/lib/citation";

export function AssistantMessage({
  message,
  selectedCourse,
  isTyping = false,
  onTypingComplete,
}) {
  useEffect(() => {
    if (isTyping && onTypingComplete) {
      onTypingComplete();
    }
  }, [isTyping, onTypingComplete]);

  const citation = buildCitation({ course: selectedCourse, message });

  return (
    <article className="message-appear">
      <div className="flex items-baseline gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-faint">
        <span>Answer</span>
        <time>{message.timestamp}</time>
      </div>
      <Message className="mt-2 gap-4">
        <BrandMark className="mt-1 h-5 w-5 shrink-0 text-accent-soft" />
        <div className="min-w-0 flex-1">
          <MessageContent
            markdown
            className="answer-prose max-w-none rounded-none bg-transparent p-0 text-ink"
          >
            {message.text}
          </MessageContent>
          <div className="mt-5">
            <CitationChip citation={citation} />
          </div>
        </div>
      </Message>
    </article>
  );
}
