/**
 * ChatInput - Composer built on prompt-kit PromptInput, restyled to tokens.
 * Keeps the voice button and daily usage counter.
 */
"use client";
import React, { useState } from "react";
import { cn } from "@/lib/utils";
import {
  PromptInput,
  PromptInputTextarea,
  PromptInputActions,
} from "../prompt-kit/prompt-input";
import { ArrowUp, Loader2, Mic, PauseCircle } from "lucide-react";
import { formatQuotaUsed } from "@/lib/quota";

export const ChatInput = ({
  onSend,
  isLoading = false,
  placeholder = "Type your message...",
  className,
  voiceAgent,
}) => {
  const [message, setMessage] = useState("");

  const submit = () => {
    if (!message.trim() || isLoading) return;
    onSend(message.trim());
    setMessage("");
  };

  const quotaUsed = voiceAgent?.quota ? formatQuotaUsed(voiceAgent.quota) : null;

  return (
    <div className={cn("border-t border-rule bg-background", className)}>
      <div className="mx-auto w-full max-w-3xl px-6 pb-4 pt-3">
        <PromptInput
          value={message}
          onValueChange={setMessage}
          onSubmit={submit}
          isLoading={isLoading}
          disabled={isLoading}
          className="border-rule bg-surface-raised p-2 shadow-none focus-within:border-accent/70"
        >
          <PromptInputTextarea
            placeholder={placeholder}
            aria-label="Ask a question"
            className="font-sans text-[15px] text-ink placeholder:text-ink-faint"
          />

          <PromptInputActions className="justify-between pt-1">
            <div className="flex items-center gap-2">
              {voiceAgent && (
                <>
                  <button
                    type="button"
                    onClick={voiceAgent.recording ? voiceAgent.onStop : voiceAgent.onStart}
                    disabled={
                      voiceAgent.processing || (!voiceAgent.recording && !voiceAgent.canRecord)
                    }
                    className={cn(
                      "flex h-8 items-center gap-2 rounded-sm border px-3 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors disabled:cursor-not-allowed disabled:opacity-50",
                      voiceAgent.recording
                        ? "border-destructive bg-destructive text-destructive-foreground hover:bg-destructive"
                        : "border-rule text-ink-muted hover:border-ink-faint hover:text-ink"
                    )}
                  >
                    {voiceAgent.processing ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : voiceAgent.recording ? (
                      <PauseCircle className="h-3.5 w-3.5" />
                    ) : (
                      <Mic className="h-3.5 w-3.5" />
                    )}
                    {voiceAgent.recording ? "Stop" : "Voice"}
                  </button>
                  {quotaUsed && (
                    <span
                      className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint"
                      title="Daily questions used"
                    >
                      {quotaUsed} used today
                    </span>
                  )}
                </>
              )}
            </div>

            <button
              type="button"
              onClick={submit}
              disabled={isLoading || !message.trim()}
              aria-label="Send message"
              className="flex h-8 w-8 items-center justify-center rounded-sm bg-accent text-accent-foreground transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:bg-secondary disabled:text-ink-faint"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <ArrowUp className="h-4 w-4" />
              )}
            </button>
          </PromptInputActions>
        </PromptInput>

        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">
          Enter to send · Shift + Enter for a new line
        </p>
      </div>
    </div>
  );
};
