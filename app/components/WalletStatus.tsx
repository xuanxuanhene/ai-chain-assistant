"use client";

import { useAccount, useBalance, useChainId } from "wagmi";
import { formatBalance } from "../lib/transfer";
import { formatAddress } from "../lib/parser";
import { monadTestnet } from "../wagmi";

export default function WalletStatus() {
  const { address, isConnected, isConnecting } = useAccount();
  const chainId = useChainId();
  const { data: balance, isLoading: balanceLoading } = useBalance({
    address,
    query: {
      enabled: isConnected,
      refetchInterval: 10000,
    },
  });

  const isCorrectNetwork = chainId === monadTestnet.id;

  if (!isConnected) {
    return (
      <div className="flex items-center gap-3 px-4 py-2 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
        <div className="w-2 h-2 rounded-full bg-slate-400 animate-pulse" />
        <span className="text-sm text-slate-500 dark:text-slate-400">
          {isConnecting ? "连接中..." : "未连接钱包"}
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4 px-4 py-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
      <div className="flex items-center gap-2">
        <div className={`w-2 h-2 rounded-full ${isCorrectNetwork ? "bg-emerald-500" : "bg-amber-500"}`} />
        <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
          {formatAddress(address || "", 8, 6)}
        </span>
      </div>
      
      <div className="h-4 w-px bg-slate-300 dark:bg-slate-600" />
      
      <div className="flex items-center gap-2">
        {balanceLoading ? (
          <div className="w-16 h-4 bg-slate-200 dark:bg-slate-700 rounded animate-pulse" />
        ) : (
          <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
            {balance ? formatBalance(balance.value) : "0"} {balance?.symbol || "MON"}
          </span>
        )}
      </div>

      {!isCorrectNetwork && (
        <div className="ml-auto px-2 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-xs font-medium rounded-lg">
          网络错误
        </div>
      )}
    </div>
  );
}
