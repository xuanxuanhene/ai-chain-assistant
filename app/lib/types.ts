// 支持的操作类型
export type ActionType = "transfer" | "balance" | "swap" | "unknown";

// 解析后的意图
export interface ParsedIntent {
  action: ActionType;
  token: string;
  amount?: string;
  to?: string;
  from?: string;
  rawInput: string;
  confidence: number; // 0-1 置信度
}

// 交易预览
export interface TransactionPreview {
  type: ActionType;
  title: string;
  description: string;
  from?: string;
  to?: string;
  amount?: string;
  token?: string;
  estimatedGas?: string;
  riskLevel: "low" | "medium" | "high";
  riskWarning?: string;
  steps: string[];
}

// 聊天消息
export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: number;
  type?: "text" | "transaction" | "error" | "info";
  txHash?: string;
  txStatus?: "pending" | "success" | "failed";
  intent?: ParsedIntent;
  preview?: TransactionPreview;
}

// 交易记录
export interface TransactionRecord {
  hash: string;
  type: ActionType;
  from: string;
  to?: string;
  amount?: string;
  token?: string;
  timestamp: number;
  status: "pending" | "success" | "failed";
  explorerUrl?: string;
}
