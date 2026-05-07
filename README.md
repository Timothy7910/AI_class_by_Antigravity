# AI 智慧課堂 (AI ClassRoom)

這是一個基於 Next.js 14+ (App Router) 與 Tailwind CSS 開發的「AI 智慧課堂」專案。主要用於在線互動學習與 AI 助教答疑，提供豐富的教學場景感與交互式體驗。

## 特色功能

- **教學場景感**：左側為「黑板/教學區」，右側為「討論區/AI 助教區」，讓學生在學習與提問間無縫切換。
- **Markdown 與數學公式支援**：AI 回應支援完整的 Markdown 渲染，包含代碼高亮（Syntax Highlighting）與 KaTeX 數學公式渲染。
- **流式回應（Streaming）**：模擬真實打字效果，提供即時的互動體驗。
- **快速提問**：提供常見問題按鈕，幫助學生快速發起有價值的提問。
- **自動捲動**：對話框會跟隨新訊息自動捲動，當使用者手動往上捲動時，會自動暫停跟隨。
- **響應式設計**：完美適配桌面端與平板電腦/手機裝置。

## 模組說明

專案採用嚴謹的模組化拆分，各組件職責明確：

- \`src/components/chat/ChatWindow.tsx\`：聊天室主視窗，處理對話狀態、Streaming 流式接收以及自動捲動邏輯。
- \`src/components/chat/MessageBubble.tsx\`：單條訊息氣泡組件，根據發送者（User 或 AI）呈現不同樣式。
- \`src/components/chat/MarkdownRenderer.tsx\`：負責安全且美觀地渲染 Markdown 內容，內建程式碼高亮與數學公式支援。
- \`src/components/chat/QuickQuestions.tsx\`：常見問題的「快速提問」按鈕區塊。
- \`src/components/layout/TeachingBoard.tsx\`：左側的「黑板」區塊，展示教學講義或重點。
- \`src/components/layout/MainLayout.tsx\`：整體畫面的排版佈局，處理 RWD (Responsive Web Design)。
- \`src/app/api/chat/route.ts\`：模擬後端 AI 串接的 API，支援模擬的流式傳輸（Streaming）。

## 技術棧

- **框架**：Next.js 15 (App Router) / React 19 (Hooks only)
- **樣式**：Tailwind CSS v4
- **組件庫**：shadcn/ui (Radix UI)
- **圖標**：lucide-react
- **Markdown 渲染**：react-markdown, remark-gfm, remark-math, rehype-katex, react-syntax-highlighter

## 安裝與運行步驟

1. **安裝依賴**
   \`\`\`bash
   npm install
   \`\`\`

2. **運行開發伺服器**
   \`\`\`bash
   npm run dev
   \`\`\`

3. **開啟瀏覽器**
   請至 [http://localhost:3000](http://localhost:3000) 預覽 AI 智慧課堂的畫面。

## 擴展指南

- 若需串接真實的 OpenAI API，請至 \`src/app/api/chat/route.ts\`，引入 \`openai\` 與 \`ai\` (Vercel AI SDK) 套件，將模擬的 Response 替換為實際的 Streaming API。
- 若需增加更多學科內容，可於 \`src/components/layout/TeachingBoard.tsx\` 實作更複雜的狀態管理與教材切換。
