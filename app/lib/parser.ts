import { ParsedIntent, ActionType } from "./types";

/**
 * 本地命令解析器（无 AI 时的降级方案）
 * 支持常见格式的转账命令
 */
export function parseCommandLocal(command: string): ParsedIntent | null {
  const trimmed = command.trim();
  
  // 尝试匹配转账格式
  // 支持: "send X ETH/MON to 0x...", "转 X MON 给 0x...", "给 0x... 转 X MON" 等
  
  const patterns: { regex: RegExp; action: ActionType }[] = [
    // send X TOKEN to ADDRESS
    { regex: /send\s+(\d+(?:\.\d+)?)\s+(\w+)\s+to\s+(0x[a-fA-F0-9]{40})/i, action: "transfer" },
    // transfer X TOKEN to ADDRESS
    { regex: /transfer\s+(\d+(?:\.\d+)?)\s+(\w+)\s+to\s+(0x[a-fA-F0-9]{40})/i, action: "transfer" },
    // 转 X TOKEN 给 ADDRESS
    { regex: /转\s*(\d+(?:\.\d+)?)\s*(\w+)\s*给\s+(0x[a-fA-F0-9]{40})/, action: "transfer" },
    // 给 ADDRESS 转 X TOKEN
    { regex: /给\s*(0x[a-fA-F0-9]{40})\s*转\s*(\d+(?:\.\d+)?)\s*(\w+)/, action: "transfer" },
    // 发送 X TOKEN 到 ADDRESS
    { regex: /发送\s*(\d+(?:\.\d+)?)\s*(\w+)\s*到\s+(0x[a-fA-F0-9]{40})/, action: "transfer" },
  ];

  for (const { regex, action } of patterns) {
    const match = trimmed.match(regex);
    if (match) {
      // 根据不同模式提取参数
      if (action === "transfer") {
        const hasAddressFirst = regex.source.includes("给\\s*(0x");
        if (hasAddressFirst) {
          return {
            action,
            token: match[3].toUpperCase(),
            amount: match[2],
            to: match[1],
            rawInput: trimmed,
            confidence: 0.8,
          };
        } else {
          return {
            action,
            token: match[2].toUpperCase(),
            amount: match[1],
            to: match[3],
            rawInput: trimmed,
            confidence: 0.8,
          };
        }
      }
    }
  }

  // 检测余额查询
  if (/balance|余额|我的余额|查余额/i.test(trimmed)) {
    return {
      action: "balance",
      token: "MON",
      rawInput: trimmed,
      confidence: 0.7,
    };
  }

  return null;
}

/**
 * 规范化代币符号
 */
export function normalizeTokenSymbol(token: string): string {
  const upper = token.toUpperCase();
  // 常见别名映射
  const aliases: Record<string, string> = {
    "ETH": "MON",
    "ETHER": "MON",
    "NATIVE": "MON",
    "原生币": "MON",
  };
  return aliases[upper] || upper;
}

/**
 * 验证地址格式
 */
export function isValidAddress(address: string): boolean {
  return /^0x[a-fA-F0-9]{40}$/.test(address);
}

/**
 * 格式化地址显示（中间省略）
 */
export function formatAddress(address: string, start = 6, end = 4): string {
  if (!address) return "";
  if (address.length <= start + end) return address;
  return `${address.slice(0, start)}...${address.slice(-end)}`;
}
