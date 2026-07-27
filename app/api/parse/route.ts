import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const systemPrompt = `你是一个 Web3 区块链交易意图解析器。你的任务是分析用户的自然语言输入，提取出结构化的交易意图。

当前网络：Monad Testnet
原生代币：MON

支持的操作类型：
1. transfer - 转账（发送代币到某个地址）
2. balance - 查询余额
3. swap - 兑换代币（暂未完全支持）
4. unknown - 无法识别的操作

请严格以 JSON 格式返回，不要包含任何其他文字。格式如下：
{
  "action": "transfer" | "balance" | "swap" | "unknown",
  "token": "代币符号，如 MON, USDC",
  "amount": "数量，字符串格式，如 '0.1'",
  "to": "接收方地址，0x开头",
  "confidence": 0.0到1.0之间的置信度,
  "explanation": "简短的中文解释，告诉用户你理解了什么"
}

注意：
- 如果是 ETH，自动转换为 MON
- 如果信息不完整，confidence 设低一些
- 余额查询不需要 amount 和 to 字段
- 如果完全无法理解，action 设为 unknown`;

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Invalid message" },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;
    
    // 如果没有配置 OpenAI API Key，返回降级方案提示
    if (!apiKey) {
      return NextResponse.json({
        useFallback: true,
        message: "未配置 OpenAI API Key，使用本地解析器",
      });
    }

    const openai = new OpenAI({ apiKey });
    const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

    const response = await openai.chat.completions.create({
      model,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: message },
      ],
      temperature: 0.3,
      response_format: { type: "json_object" },
    });

    const content = response.choices[0]?.message?.content;
    
    if (!content) {
      return NextResponse.json(
        { error: "Empty response from AI" },
        { status: 500 }
      );
    }

    const parsed = JSON.parse(content);

    return NextResponse.json({
      ...parsed,
      rawInput: message,
    });
  } catch (error) {
    console.error("AI parse error:", error);
    return NextResponse.json(
      { error: "AI parsing failed", useFallback: true },
      { status: 500 }
    );
  }
}
