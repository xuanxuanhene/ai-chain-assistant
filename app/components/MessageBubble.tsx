"use client";

import { ChatMessage } from "../lib/types";
import { getExplorerUrl } from "../lib/transfer";

interface MessageBubbleProps {
  message: ChatMessage;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";
  const isSystem = message.role === "system";

  if (isSystem) {
    return (
      <div className="flex justify-center my-4">
        <div className="px-4 py-2 bg-slate-100 dark:bg-slate-800/50 rounded-full text-xs text-slate-500 dark:text-slate-400">
          {message.content}
        </div>
      </div>
    );
  }

  return (
    <div className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}>
      {/* 头像 */}
      <div className={`flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold ${
        isUser 
          ? "bg-gradient-to-br from-violet-500 to-indigo-600 text-white" 
          : "bg-gradient-to-br from-emerald-400 to-cyan-500 text-white"
      }`}>
        {isUser ? "你" : "AI"}
      </div>

      {/* 消息内容 */}
      <div className={`flex flex-col ${isUser ? "items-end" : "items-start"} max-w-[80%]`}>
        <div className={`px-4 py-3 rounded-2xl ${
          isUser
            ? "bg-violet-600 text-white rounded-tr-sm"
            : "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-tl-sm"
        }`}>
          <div className="text-sm leading-relaxed whitespace-pre-wrap">
            {renderMarkdown(message.content)}
          </div>
        </div>

        {/* 交易状态 */}
        {message.txHash && message.txStatus && (
          <div className="mt-2 flex items-center gap-2 text-xs">
            {message.txStatus === "pending" && (
              <span className="flex items-center gap-1 text-amber-600 dark:text-amber-400">
                <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse" />
                交易确认中...
              </span>
            )}
            {message.txStatus === "success" && (
              <a
                href={getExplorerUrl(message.txHash)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                交易成功 · 查看
              </a>
            )}
            {message.txStatus === "failed" && (
              <span className="flex items-center gap-1 text-red-600 dark:text-red-400">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                交易失败
              </span>
            )}
          </div>
        )}

        {/* 时间戳 */}
        <span className="mt-1 text-xs text-slate-400">
          {formatTime(message.timestamp)}
        </span>
      </div>
    </div>
  );
}

// 简单的 Markdown 渲染（支持粗体、代码、链接）
function renderMarkdown(text: string): React.ReactNode {
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  
  // 匹配 **粗体**, `代码`, [链接](url)
  const regex = /(\*\*[^*]+\*\*)|(`[^`]+`)|(\[[^\]]+\]\([^)]+\))/g;
  let match;
  
  let key = 0;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    
    const matched = match[0];
    
    if (matched.startsWith("**") && matched.endsWith("**")) {
      parts.push(<strong key={key++} className="font-semibold">{matched.slice(2, -2)}</strong>);
    } else if (matched.startsWith("`") && matched.endsWith("`")) {
      parts.push(
        <code 
          key={key++} 
          className="px-1.5 py-0.5 bg-black/10 dark:bg-white/10 rounded text-xs font-mono"
        >
          {matched.slice(1, -1)}
        </code>
      );
    } else if (matched.startsWith("[") && matched.includes("](")) {
      const linkMatch = matched.match(/\[([^\]]+)\]\(([^)]+)\)/);
      if (linkMatch) {
        parts.push(
          <a
            key={key++}
            href={linkMatch[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:opacity-80"
          >
            {linkMatch[1]}
          </a>
        );
      }
    }
    
    lastIndex = match.index + matched.length;
  }
  
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  
  return parts.length > 0 ? parts : text;
}

function formatTime(timestamp: number): string {
  const date = new Date(timestamp);
  return date.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" });
}
