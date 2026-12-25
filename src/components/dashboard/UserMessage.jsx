"use client";
import React from "react";
import { Message, MessageContent } from "../prompt-kit/message";

export function UserMessage({ message }) {
  return (
    <div className="message-appear flex flex-col items-end gap-1.5">
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-faint">
        You · {message.timestamp}
      </span>
      <Message className="w-full justify-end">
        <MessageContent className="max-w-[85%] rounded-sm border border-rule bg-secondary px-4 py-3 text-[15px] leading-relaxed text-ink">
          {message.text}
        </MessageContent>
      </Message>
    </div>
  );
}
