"use client";

import { TransactionPreview } from "../lib/types";
import { formatAddress } from "../lib/parser";
import { getAddressExplorerUrl } from "../lib/transfer";

interface TransactionPreviewCardProps {
  preview: TransactionPreview;
  onConfirm: () => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export default function TransactionPreviewCard({
  preview,
  onConfirm,
  onCancel,
  isLoading = false,
}: TransactionPreviewCardProps) {
  const riskColors = {
    low: "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800",
    medium: "bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800",
    high: "bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800",
  };

  const riskLabels = {
    low: "低风险",
    medium: "中风险",
    high: "高风险",
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-lg">
      {/* 头部 */}
      <div className="px-5 py-4 bg-gradient-to-r from-violet-50 to-indigo-50 dark:from-violet-900/20 dark:to-indigo-900/20 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 flex items-center justify-center shadow-sm">
              <svg className="w-5 h-5 text-violet-600 dark:text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-slate-800 dark:text-slate-100">{preview.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">请确认交易信息</p>
            </div>
          </div>
          <div className={`px-2.5 py-1 rounded-full text-xs font-medium border ${riskColors[preview.riskLevel]}`}>
            {riskLabels[preview.riskLevel]}
          </div>
        </div>
      </div>

      {/* 详情 */}
      <div className="p-5 space-y-4">
        {preview.amount && preview.token && (
          <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-700">
            <span className="text-sm text-slate-500 dark:text-slate-400">转账金额</span>
            <span className="text-lg font-bold text-slate-800 dark:text-slate-100">
              {preview.amount} {preview.token}
            </span>
          </div>
        )}

        {preview.to && (
          <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-700">
            <span className="text-sm text-slate-500 dark:text-slate-400">接收地址</span>
            <a
              href={getAddressExplorerUrl(preview.to)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-mono text-violet-600 dark:text-violet-400 hover:underline"
            >
              {formatAddress(preview.to, 10, 8)}
            </a>
          </div>
        )}

        {preview.estimatedGas && (
          <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-700">
            <span className="text-sm text-slate-500 dark:text-slate-400">预估 Gas</span>
            <span className="text-sm text-slate-700 dark:text-slate-300">{preview.estimatedGas}</span>
          </div>
        )}

        {/* 风险提示 */}
        {preview.riskWarning && (
          <div className={`p-3 rounded-xl ${riskColors[preview.riskLevel]} bg-opacity-50 border`}>
            <div className="flex items-start gap-2">
              <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span className="text-sm">{preview.riskWarning}</span>
            </div>
          </div>
        )}

        {/* 操作步骤 */}
        <div className="pt-2">
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">执行步骤：</p>
          <div className="space-y-1.5">
            {preview.steps.map((step, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-[10px] font-medium text-slate-500 dark:text-slate-400">
                  {index + 1}
                </div>
                <span className="text-xs text-slate-600 dark:text-slate-300">{step}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 操作按钮 */}
      <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-700 flex gap-3">
        <button
          onClick={onCancel}
          disabled={isLoading}
          className="flex-1 px-4 py-2.5 text-sm font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors disabled:opacity-50"
        >
          取消
        </button>
        <button
          onClick={onConfirm}
          disabled={isLoading}
          className="flex-1 px-4 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 rounded-xl shadow-lg shadow-violet-500/25 transition-all hover:shadow-violet-500/40 disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              处理中...
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              确认交易
            </>
          )}
        </button>
      </div>
    </div>
  );
}
