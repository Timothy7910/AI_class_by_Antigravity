import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const latestMessage = messages[messages.length - 1].content;

    // Mock API: 根據不同學科或問題給出專業的回覆
    let responseText = "";

    if (latestMessage.includes("數學") || latestMessage.includes("公式")) {
      responseText = `這是一個數學問題。我們可以這樣來理解：\n\n一元二次方程式的求根公式為：\n\n$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$\n\n這個公式幫助我們找出拋物線與 x 軸的交點。`;
    } else if (latestMessage.includes("程式") || latestMessage.includes("代碼")) {
      responseText = `關於程式設計，這裡有一個 React 組件的範例：\n\n\`\`\`tsx\nimport React from 'react';\n\nexport const HelloWorld = () => {\n  return <div>Hello World!</div>;\n};\n\`\`\`\n\n你可以看到這是一個非常基礎的函式組件。`;
    } else {
      responseText = `這是一個很好的問題！作為你的 AI 助教，我認為這值得深入探討。\n\n1. **首先**，我們需要釐清基本概念。\n2. **其次**，結合實際應用場景。\n3. **最後**，你可以嘗試自己總結一下。\n\n你有什麼特別想深入了解的部分嗎？`;
    }

    // 將回覆轉化為 ReadableStream 以實現 Streaming 效果
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        const words = responseText.split("");
        for (let i = 0; i < words.length; i++) {
          await new Promise((resolve) => setTimeout(resolve, 30)); // 模擬打字延遲
          controller.enqueue(encoder.encode(words[i]));
        }
        controller.close();
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Transfer-Encoding": "chunked",
      },
    });
  } catch (error) {
    return NextResponse.json({ error: "發生錯誤" }, { status: 500 });
  }
}
