import { ParsedIntent, TransactionPreview } from "./types";
import { normalizeTokenSymbol } from "./parser";

/**
 * 生成交易预览（本地版本，无 AI 时使用）
 */
export function generateTransactionPreview(intent: ParsedIntent): TransactionPreview | null {
  if (intent.action === "transfer") {
    const token = normalizeTokenSymbol(intent.token || "MON");
    const isNative = token === "MON";
    
    const steps = [
      "验证钱包连接状态",
      "确认当前网络为 Monad Testnet",
      "构建交易数据",
      "弹出钱包签名窗口",
      "等待交易上链确认",
      "返回交易结果",
    ];

    let riskLevel: "low" | "medium" | "high" = "low";
    let riskWarning: string | undefined;

    // 简单风险评估
    const amountNum = parseFloat(intent.amount || "0");
    if (amountNum > 100) {
      riskLevel = "medium";
      riskWarning = "转账金额较大，请仔细核对收款地址";
    }

    return {
      type: "transfer",
      title: `转账 ${intent.amount} ${token}`,
      description: `向 ${intent.to?.slice(0, 10)}...${intent.to?.slice(-8)} 转账 ${intent.amount} ${token}`,
      from: undefined, // 将在前端填充
      to: intent.to,
      amount: intent.amount,
      token,
      estimatedGas: isNative ? "~0.0001 MON" : "~0.0005 MON",
      riskLevel,
      riskWarning,
      steps,
    };
  }

  if (intent.action === "balance") {
    return {
      type: "balance",
      title: "查询余额",
      description: "查询当前钱包的 MON 余额",
      riskLevel: "low",
      steps: ["读取钱包地址", "查询链上余额", "显示结果"],
    };
  }

  return null;
}

/**
 * 生成友好的错误解释
 */
export function explainError(error: unknown): { title: string; message: string; suggestion?: string } {
  const message = error instanceof Error ? error.message : String(error);
  const lowerMessage = message.toLowerCase();

  if (lowerMessage.includes("user rejected") || lowerMessage.includes("用户拒绝") || lowerMessage.includes("denied")) {
    return {
      title: "交易已取消",
      message: "您在钱包中拒绝了本次交易签名。",
      suggestion: "如果想继续操作，请重新发起并在钱包中点击确认。",
    };
  }

  if (lowerMessage.includes("insufficient funds") || lowerMessage.includes("余额不足")) {
    return {
      title: "余额不足",
      message: "您的钱包余额不足以支付本次转账金额和 Gas 费用。",
      suggestion: "请先充值一些 MON 测试币，可以去 Monad 水龙头领取。",
    };
  }

  if (lowerMessage.includes("network") || lowerMessage.includes("chain") || lowerMessage.includes("网络")) {
    return {
      title: "网络错误",
      message: "当前网络不匹配或 RPC 连接失败。",
      suggestion: "请确保您的钱包已切换到 Monad Testnet 网络。",
    };
  }

  if (lowerMessage.includes("not installed") || lowerMessage.includes("not found") || lowerMessage.includes("没有安装")) {
    return {
      title: "未检测到钱包",
      message: "没有检测到浏览器钱包插件（如 MetaMask）。",
      suggestion: "请先安装 MetaMask 或其他支持的钱包插件。",
    };
  }

  return {
    title: "交易失败",
    message: message || "发生了未知错误",
    suggestion: "请稍后重试，或检查网络连接。",
  };
}

/**
 * 生成欢迎消息
 */
export function getWelcomeMessage(): string {
  return `👋 你好！我是 **AI Chain Assistant**，你的 Web3 智能助手。

我可以帮你：
• 💸 **转账** — "给 0x... 转 0.1 MON"
• 💰 **查余额** — "我的余额是多少"
• 🔍 **解释交易** — 帮你看懂交易详情和风险

试试对我说：\`send 0.01 MON to 0x742d35Cc6634C0532925a3b844Bc9e7595f7AAA2\`

*当前网络：Monad Testnet*`;
}

/**
 * 生成交易成功消息
 */
export function getSuccessMessage(txHash: string, explorerUrl: string): string {
  return `✅ **交易已提交！**

交易哈希：\`${txHash}\`

[在区块浏览器中查看](${explorerUrl})

交易已广播到 Monad 网络，通常几秒钟内即可确认。`;
}
