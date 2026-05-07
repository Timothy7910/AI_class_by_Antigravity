"use client";

import React from "react";
import { BookOpen, Presentation, Video } from "lucide-react";

/**
 * 黑板/教學區組件，模擬課堂的白板或教學講義區。
 */
export const TeachingBoard: React.FC = () => {
  return (
    <div className="flex flex-col h-full bg-slate-900 text-slate-100 rounded-xl overflow-hidden shadow-sm">
      {/* 工具列 */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-700 bg-slate-800">
        <div className="flex items-center gap-2">
          <Presentation className="w-5 h-5 text-blue-400" />
          <h1 className="font-semibold text-sm md:text-base tracking-wide">AI 智慧課堂 - 進階數學</h1>
        </div>
        <div className="flex gap-3">
          <button className="p-2 hover:bg-slate-700 rounded-md transition-colors" title="教學講義">
            <BookOpen className="w-4 h-4" />
          </button>
          <button className="p-2 hover:bg-slate-700 rounded-md transition-colors" title="視訊畫面">
            <Video className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 黑板內容 */}
      <div className="flex-1 p-6 md:p-10 flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#475569 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
        
        <div className="z-10 text-center space-y-6 max-w-2xl">
          <h2 className="text-2xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
            今天的主題：一元二次方程式
          </h2>
          
          <div className="p-6 rounded-lg bg-slate-800/80 border border-slate-700 shadow-xl backdrop-blur-sm mt-8">
            <p className="text-lg md:text-xl font-mono mb-4 text-emerald-300">
              ax² + bx + c = 0
            </p>
            <div className="h-px w-full bg-slate-700 my-4"></div>
            <p className="text-slate-300 leading-relaxed text-sm md:text-base">
              在代數中，一元二次方程式是未知數的最高次數為二的多項式方程式。
              我們可以使用<span className="text-blue-400 font-semibold mx-1">求根公式</span>來找出方程式的解。
              如果你有任何疑問，隨時可以在右側的討論區向 AI 助教提問！
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
