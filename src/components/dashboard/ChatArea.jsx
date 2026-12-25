/**
 * ChatArea - Scrollable conversation region built on prompt-kit ChatContainer.
 */
"use client";
import React from "react";
import {
  ChatContainerRoot,
  ChatContainerContent,
} from "../prompt-kit/chat-container";
import { MessageItem } from "./MessageItem";
import { LoadingMessage } from "./LoadingMessage";
import WelcomeScreen from "./WelcomeScreen";

export const ChatArea = ({
  messages,
  isLoading,
  typingMessageId,
  selectedCourse,
  onExampleClick,
  onTypingComplete,
}) => {
  return (
    <ChatContainerRoot className="min-h-0 flex-1">
      <ChatContainerContent className="mx-auto w-full max-w-3xl gap-8 px-6 py-10">
        {messages.length === 0 ? (
          <WelcomeScreen
            selectedCourse={selectedCourse}
            onExampleClick={onExampleClick}
          />
        ) : (
          <>
            {messages.map((message) => (
              <MessageItem
                key={message.id}
                message={message}
                selectedCourse={selectedCourse}
                isTyping={typingMessageId === message.id}
                onTypingComplete={onTypingComplete}
              />
            ))}

            {isLoading && <LoadingMessage />}
          </>
        )}
      </ChatContainerContent>
    </ChatContainerRoot>
  );
};
