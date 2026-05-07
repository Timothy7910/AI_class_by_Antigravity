"use client";

import React from "react";
import { TeachingBoard } from "./TeachingBoard";
import { ChatWindow } from "../chat/ChatWindow";

/**
 * 主佈局組件，將畫面切分為左側教學區與右側討論區。
 * 在平板與手機上則會自動改為上下佈局或側邊欄。
 */
export const MainLayout: React.FC = () => {
  return (
    <div className="flex flex-col lg:flex-row w-full h-screen bg-muted/20 p-2 md:p-4 gap-4">
      {/* 左側：黑板/教學區 (在桌機上佔用較多空間) */}
      <div className="flex-1 lg:flex-[2] min-h-[40vh] lg:min-h-0">
        <TeachingBoard />
      </div>
      
      {/* 右側：討論區/AI 助教區 */}
      <div className="flex-1 lg:flex-[1] min-h-[50vh] lg:min-h-0 h-full flex flex-col">
        <ChatWindow />
      </div>
    </div>
  );
};
