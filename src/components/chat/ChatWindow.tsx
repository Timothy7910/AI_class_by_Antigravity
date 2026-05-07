"use client";

import React, { useState, useRef, useEffect } from "react";
import { MessageBubble, Message } from "./MessageBubble";
import { QuickQuestions } from "./QuickQuestions";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, Bot, Loader2 } from "lucide-react";

/**
 * 聊天室主視窗，處理消息狀態、流式渲染（Streaming）以及自動捲動。
 */
export const ChatWindow: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "你好！我是你的 AI 助教。今天的課程有什麼問題想問我嗎？",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isAutoScrollEnabled, setIsAutoScrollEnabled] = useState(true);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 捲動到底部邏輯
  const scrollToBottom = () => {
    if (isAutoScrollEnabled && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isAutoScrollEnabled]);

  // 監聽使用者手動捲動以決定是否暫停自動捲動
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const isAtBottom = target.scrollHeight - target.scrollTop <= target.clientHeight + 50;
    setIsAutoScrollEnabled(isAtBottom);
  };

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);
    setIsAutoScrollEnabled(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMessage] }),
      });

      if (!response.ok) throw new Error("API 請求失敗");
      if (!response.body) throw new Error("無效的響應體");

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      
      const aiMessageId = (Date.now() + 1).toString();
      setMessages((prev) => [
        ...prev,
        { id: aiMessageId, role: "assistant", content: "" },
      ]);

      let done = false;
      while (!done) {
        const { value, done: readerDone } = await reader.read();
        done = readerDone;
        if (value) {
          const chunk = decoder.decode(value, { stream: true });
          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === aiMessageId ? { ...msg, content: msg.content + chunk } : msg
            )
          );
        }
      }
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: "assistant",
          content: "抱歉，系統遇到了一些錯誤，請稍後再試。",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-background border rounded-xl overflow-hidden shadow-sm">
      {/* 標題欄 */}
      <div className="flex items-center px-4 py-3 border-b bg-card text-card-foreground">
        <Bot className="w-5 h-5 mr-2 text-primary" />
        <h2 className="font-semibold text-sm md:text-base">AI 助教答疑區</h2>
      </div>

      {/* 消息區域 */}
      <ScrollArea 
        className="flex-1 p-4" 
        onScrollCapture={handleScroll}
      >
        <div className="flex flex-col pb-4">
          {messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}
          {/* 用於捲動定位的空元素 */}
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      {/* 輸入區域 */}
      <div className="p-3 md:p-4 bg-muted/30 border-t">
        {messages.length === 1 && (
          <QuickQuestions onSelect={handleSendMessage} />
        )}
        <form
          className="flex items-center gap-2 mt-2"
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(inputValue);
          }}
        >
          <Input
            placeholder="向 AI 助教提問..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isLoading}
            className="flex-1 bg-background"
          />
          <Button type="submit" disabled={!inputValue.trim() || isLoading} size="icon" className="shrink-0">
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </Button>
        </form>
      </div>
    </div>
  );
};
