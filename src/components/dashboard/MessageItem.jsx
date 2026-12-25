"use client";
import React from "react";
import { UserMessage } from "./UserMessage";
import { AssistantMessage } from "./AssistantMessage";
import { ChatErrorState } from "./ChatErrorState";
import { NotInTextbookState } from "./NotInTextbookState";

export function MessageItem({
  message,
  selectedCourse,
  isTyping = false,
  onTypingComplete,
}) {
  if (message.sender === "user") {
    return <UserMessage message={message} />;
  }

  if (message.meta?.error) {
    return <ChatErrorState message={message} />;
  }

  if (message.meta?.gated) {
    return <NotInTextbookState message={message} />;
  }

  return (
    <AssistantMessage
      message={message}
      selectedCourse={selectedCourse}
      isTyping={isTyping}
      onTypingComplete={onTypingComplete}
    />
  );
}
