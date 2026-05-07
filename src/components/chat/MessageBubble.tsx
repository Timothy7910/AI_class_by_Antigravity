"use client";

import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MarkdownRenderer } from "./MarkdownRenderer";
import { cn } from "@/lib/utils";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

interface MessageBubbleProps {
  message: Message;
}

/**
 * 負責渲染單條對話的組件。區分用戶與 AI 助教的視覺樣式。
 */
export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.role === "user";

  return (
    <div className={cn("flex w-full mb-6", isUser ? "justify-end" : "justify-start")}>
      <div className={cn("flex max-w-[85%] gap-3", isUser ? "flex-row-reverse" : "flex-row")}>
        {/* 頭像區域 */}
        <Avatar className="w-8 h-8 md:w-10 md:h-10 border shadow-sm">
          {isUser ? (
            <>
              <AvatarImage src="/user-avatar.png" />
              <AvatarFallback className="bg-primary text-primary-foreground text-xs md:text-sm">我</AvatarFallback>
            </>
          ) : (
            <>
              <AvatarImage src="/ai-avatar.png" />
              <AvatarFallback className="bg-blue-600 text-white font-bold text-xs md:text-sm">AI</AvatarFallback>
            </>
          )}
        </Avatar>

        {/* 消息內容區域 */}
        <div
          className={cn(
            "rounded-2xl px-4 py-3 shadow-sm",
            isUser ? "bg-primary text-primary-foreground rounded-tr-none" : "bg-card text-card-foreground border rounded-tl-none"
          )}
        >
          {isUser ? (
            <div className="text-sm md:text-base leading-relaxed whitespace-pre-wrap break-words">
              {message.content}
            </div>
          ) : (
            <MarkdownRenderer content={message.content} />
          )}
        </div>
      </div>
    </div>
  );
};
