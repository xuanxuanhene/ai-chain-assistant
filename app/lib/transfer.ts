import { formatEther, parseEther } from "viem";
import { monadTestnet } from "../wagmi";

/**
 * 获取区块浏览器交易链接
 */
export function getExplorerUrl(txHash: string): string {
  return `${monadTestnet.blockExplorers.default.url}/tx/${txHash}`;
}

/**
 * 获取区块浏览器地址链接
 */
export function getAddressExplorerUrl(address: string): string {
  return `${monadTestnet.blockExplorers.default.url}/address/${address}`;
}

/**
 * 格式化余额显示
 */
export function formatBalance(balance: bigint, decimals = 4): string {
  const formatted = formatEther(balance);
  const parts = formatted.split(".");
  if (parts.length === 1) return parts[0];
  return `${parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",")}.${parts[1].slice(0, decimals)}`;
}

/**
 * 验证地址
 */
export function validateAddress(address: string): { valid: boolean; error?: string } {
  if (!address) {
    return { valid: false, error: "地址不能为空" };
  }
  
  if (!/^0x[a-fA-F0-9]{40}$/.test(address)) {
    return { valid: false, error: "地址格式不正确，应为 0x 开头的 42 位十六进制字符串" };
  }
  
  return { valid: true };
}

/**
 * 验证转账金额
 */
export function validateAmount(amount: string, balance?: bigint): { valid: boolean; error?: string } {
  if (!amount || amount.trim() === "") {
    return { valid: false, error: "金额不能为空" };
  }
  
  const num = parseFloat(amount);
  if (isNaN(num) || num <= 0) {
    return { valid: false, error: "金额必须是大于 0 的数字" };
  }
  
  if (balance !== undefined) {
    try {
      const amountWei = parseEther(amount);
      if (amountWei > balance) {
        return { valid: false, error: "余额不足" };
      }
    } catch {
      return { valid: false, error: "金额格式不正确" };
    }
  }
  
  return { valid: true };
}

/**
 * 估算 Gas 费用（简单估算）
 */
export function estimateGasFee(gasPrice: bigint, gasLimit = BigInt(21000)): bigint {
  return gasPrice * gasLimit;
}
