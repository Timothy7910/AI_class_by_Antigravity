"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Lightbulb } from "lucide-react";

interface QuickQuestionsProps {
  onSelect: (question: string) => void;
}

const QUESTIONS = [
  "請幫我解釋一元二次方程式的求根公式？",
  "React 的 Hook 是什麼？",
  "如何用 Tailwind 實現垂直置中？",
];

/**
 * 常見問題快速提問區塊，幫助學生快速發起對話。
 */
export const QuickQuestions: React.FC<QuickQuestionsProps> = ({ onSelect }) => {
  return (
    <div className="flex flex-col gap-2 mt-4">
      <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium mb-1">
        <Lightbulb className="w-4 h-4 text-yellow-500" />
        <span>你可以試著問：</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {QUESTIONS.map((question, index) => (
          <Button
            key={index}
            variant="outline"
            size="sm"
            className="rounded-full text-xs md:text-sm bg-background hover:bg-muted transition-colors border-dashed"
            onClick={() => onSelect(question)}
          >
            {question}
          </Button>
        ))}
      </div>
    </div>
  );
};
