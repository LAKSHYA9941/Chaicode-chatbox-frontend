"use client";

import { cn } from "@/lib/utils";
import { Button } from "../ui/Button";
import { Card, CardContent } from "../ui/card";
import { AlertTriangle, Loader2, Mic, PauseCircle, Waves } from "lucide-react";

const STATUS_LABELS = {
  idle: "Ready for your next voice question",
  listening: "Listening... share what's on your mind",
  processing: "Cooking up a response",
};

function formatQuota(quota) {
  if (!quota?.limit) return null;
  const used = Math.max(0, quota.limit - (quota.remaining ?? 0));
  return `${used}/${quota.limit} questions used today`;
}

export function VoiceAgentPanel({
  status = "idle",
  recording = false,
  processing = false,
  error = "",
  onStart,
  onStop,
  onDismissError,
  canRecord = true,
  quota,
}) {
  const quotaLabel = formatQuota(quota);
  const isListening = status === "listening";
  const isProcessing = processing || status === "processing";

  return (
    <Card>
      <CardContent className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-1 flex-col gap-2">
          <div className="flex items-center gap-3 text-sm text-ink">
            <Waves className={cn("h-4 w-4 text-accent-soft transition", recording ? "animate-pulse" : "opacity-60")} />
            <span className="font-medium">
              {STATUS_LABELS[status] || STATUS_LABELS.idle}
            </span>
          </div>
          {quotaLabel && (
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-faint">
              {quotaLabel}
            </div>
          )}
          {error && (
            <div className="flex items-start gap-2 border-l-2 border-brass bg-brass-quiet/60 p-2 text-xs text-ink">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <div className="flex-1">
                <div>{error}</div>
                {onDismissError && (
                  <button
                    type="button"
                    onClick={onDismissError}
                    className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted hover:text-ink"
                  >
                    Dismiss
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col items-stretch justify-end gap-2 sm:flex-row">
          {isProcessing && (
            <div className="flex items-center justify-center gap-2 border border-rule bg-surface-raised px-3 py-2 text-xs text-ink-muted">
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              <span>Thinking...</span>
            </div>
          )}
          <Button
            type="button"
            variant={recording ? "destructive" : "default"}
            onClick={recording ? onStop : onStart}
            disabled={isProcessing || (!recording && !canRecord)}
            className="flex items-center gap-2 px-4 text-sm font-medium"
          >
            {recording ? (
              <>
                <PauseCircle className="h-4 w-4" />
                Stop Listening
              </>
            ) : (
              <>
                <Mic className="h-4 w-4" />
                Start Voice Chat
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
