"use client";

import { useState, useRef, useEffect } from "react";
import { useAccount, useSendTransaction, useWaitForTransactionReceipt } from "wagmi";
import { parseEther } from "viem";
import dynamic from "next/dynamic";

import WalletStatus from "./components/WalletStatus";
import MessageBubble from "./components/MessageBubble";
import ChatInput from "./components/ChatInput";
import TransactionPreviewCard from "./components/TransactionPreviewCard";

import { ChatMessage, ParsedIntent, TransactionPreview } from "./lib/types";
import { parseCommandLocal, normalizeTokenSymbol } from "./lib/parser";
import { generateTransactionPreview, getWelcomeMessage, explainError, getSuccessMessage } from "./lib/transactionUtils";
import { getExplorerUrl, validateAddress, validateAmount } from "./lib/transfer";
import { monadTestnet } from "./wagmi";

const WalletConnectNoSSR = dynamic(
  () => import("./components/WalletConnect"),
  { ssr: false }
);

export default function Home() {
  const { isConnected, chain } = useAccount();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [pendingPreview, setPendingPreview] = useState<TransactionPreview | null>(null);
  const [pendingIntent, setPendingIntent] = useState<ParsedIntent | null>(null);

  const { sendTransaction, isPending: isSending, data: txHash } = useSendTransaction();
  const { isLoading: isConfirming, isSuccess: txSuccess } = useWaitForTransactionReceipt({
    hash: txHash,
  });

  // 初始化欢迎消息
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: "welcome",
          role: "assistant",
          content: getWelcomeMessage(),
          timestamp: Date.now(),
          type: "text",
        },
      ]);
    }
  }, [messages.length]);

  // 滚动到底部
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, pendingPreview]);

  // 监听交易状态更新
  useEffect(() => {
    if (txHash) {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.txHash === txHash
            ? {
                ...msg,
                txStatus: isConfirming ? "pending" : txSuccess ? "success" : msg.txStatus,
              }
            : msg
        )
      );

      // 交易成功时更新消息内容
      if (txSuccess) {
        const successMsg = getSuccessMessage(txHash, getExplorerUrl(txHash));
        setMessages((prev) =>
          prev.map((msg) =>
            msg.txHash === txHash
              ? { ...msg, content: successMsg, txStatus: "success" }
              : msg
          )
        );
      }
    }
  }, [txHash, isConfirming, txSuccess]);

  // 添加消息
  const addMessage = (message: Omit<ChatMessage, "id" | "timestamp">) => {
    const newMessage: ChatMessage = {
      ...message,
      id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      timestamp: Date.now(),
    };
    setMessages((prev) => [...prev, newMessage]);
    return newMessage;
  };

  // 解析用户意图
  const parseIntent = async (input: string): Promise<ParsedIntent | null> => {
    // 先尝试本地解析
    const localResult = parseCommandLocal(input);
    if (localResult) {
      return localResult;
    }

    // 尝试 AI 解析
    try {
      const response = await fetch("/api/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });

      if (response.ok) {
        const data = await response.json();
        if (!data.useFallback && data.action) {
          return {
            action: data.action,
            token: data.token || "MON",
            amount: data.amount,
            to: data.to,
            rawInput: input,
            confidence: data.confidence || 0.7,
          };
        }
      }
    } catch {
      console.log("AI parse failed, using fallback");
    }

    return null;
  };

  // 处理用户发送消息
  const handleSend = async (input: string) => {
    if (!isConnected) {
      addMessage({
        role: "assistant",
        content: "⚠️ 请先连接钱包后再进行操作。点击右上角的「连接钱包」按钮开始使用。",
        type: "info",
      });
      return;
    }

    if (chain?.id !== monadTestnet.id) {
      addMessage({
        role: "assistant",
        content: `⚠️ 当前网络不正确。请将钱包切换到 **Monad Testnet**（Chain ID: ${monadTestnet.id}）后再试。`,
        type: "error",
      });
      return;
    }

    // 添加用户消息
    addMessage({
      role: "user",
      content: input,
      type: "text",
    });

    setIsProcessing(true);

    try {
      // 解析意图
      const intent = await parseIntent(input);

      if (!intent || intent.action === "unknown") {
        addMessage({
          role: "assistant",
          content:
            "🤔 抱歉，我不太理解你的意思。\n\n你可以试试这些指令：\n• 「给 0x... 转 0.1 MON」\n• 「查询我的余额」\n• 「send 0.01 MON to 0x...」",
          type: "text",
        });
        setIsProcessing(false);
        return;
      }

      // 处理余额查询
      if (intent.action === "balance") {
        addMessage({
          role: "assistant",
          content: "💰 正在查询你的余额，请稍候...",
          type: "info",
        });
        setIsProcessing(false);
        // 余额会自动显示在顶部，所以这里不需要额外处理
        return;
      }

      // 处理转账
      if (intent.action === "transfer") {
        // 验证参数
        const addressCheck = validateAddress(intent.to || "");
        if (!addressCheck.valid) {
          addMessage({
            role: "assistant",
            content: `❌ ${addressCheck.error}\n\n请提供正确的接收地址，格式为 0x 开头的 42 位十六进制字符串。`,
            type: "error",
          });
          setIsProcessing(false);
          return;
        }

        const amountCheck = validateAmount(intent.amount || "");
        if (!amountCheck.valid) {
          addMessage({
            role: "assistant",
            content: `❌ ${amountCheck.error}\n\n请提供有效的转账金额。`,
            type: "error",
          });
          setIsProcessing(false);
          return;
        }

        // 规范化代币
        intent.token = normalizeTokenSymbol(intent.token || "MON");

        // 生成预览
        const preview = generateTransactionPreview(intent);
        if (preview) {
          setPendingIntent(intent);
          setPendingPreview(preview);
          
          addMessage({
            role: "assistant",
            content: `我理解你想要 **${preview.title}**。\n\n请在下方确认交易详情：`,
            type: "text",
            intent,
            preview,
          });
        }
      }
    } catch (error) {
      console.error("Handle send error:", error);
      addMessage({
        role: "assistant",
        content: "❌ 处理请求时出错，请稍后重试。",
        type: "error",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  // 确认交易
  const handleConfirmTransaction = () => {
    if (!pendingIntent || !pendingPreview) return;

    setIsProcessing(true);

    try {
      const to = pendingIntent.to as `0x${string}`;
      const amount = pendingIntent.amount || "0";

      sendTransaction(
        {
          to,
          value: parseEther(amount),
          chainId: monadTestnet.id,
        },
        {
          onSuccess: (hash) => {
            addMessage({
              role: "assistant",
              content: `📤 交易已提交，等待确认中...\n\n交易哈希：\`${hash}\``,
              type: "transaction",
              txHash: hash,
              txStatus: "pending",
            });
            setPendingPreview(null);
            setPendingIntent(null);
          },
          onError: (error) => {
            const explained = explainError(error);
            addMessage({
              role: "assistant",
              content: `❌ **${explained.title}**\n\n${explained.message}${
                explained.suggestion ? `\n\n💡 ${explained.suggestion}` : ""
              }`,
              type: "error",
            });
            setPendingPreview(null);
            setPendingIntent(null);
          },
        }
      );
    } catch (error) {
      const explained = explainError(error);
      addMessage({
        role: "assistant",
        content: `❌ **${explained.title}**\n\n${explained.message}${
          explained.suggestion ? `\n\n💡 ${explained.suggestion}` : ""
        }`,
        type: "error",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  // 取消交易
  const handleCancelTransaction = () => {
    setPendingPreview(null);
    setPendingIntent(null);
    addMessage({
      role: "system",
      content: "已取消交易",
    });
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-violet-50 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950/30">
      <div className="max-w-3xl mx-auto h-screen flex flex-col">
        {/* 顶部导航 */}
        <header className="flex-shrink-0 px-6 py-4 border-b border-slate-200/60 dark:border-slate-800/60 backdrop-blur-sm bg-white/70 dark:bg-slate-900/70">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h1 className="text-lg font-bold text-slate-800 dark:text-slate-100">
                  AI Chain Assistant
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Monad Testnet · 你的 Web3 智能助手
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <WalletStatus />
              {!isConnected && <WalletConnectNoSSR />}
            </div>
          </div>
        </header>

        {/* 聊天区域 */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}

          {/* 交易预览卡片 */}
          {pendingPreview && (
            <div className="max-w-md mx-auto">
              <TransactionPreviewCard
                preview={pendingPreview}
                onConfirm={handleConfirmTransaction}
                onCancel={handleCancelTransaction}
                isLoading={isProcessing || isSending}
              />
            </div>
          )}

          {/* 加载中提示 */}
          {isProcessing && !pendingPreview && (
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-sm font-bold text-white">
                AI
              </div>
              <div className="flex items-center gap-1 px-4 py-3 bg-slate-100 dark:bg-slate-800 rounded-2xl rounded-tl-sm">
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* 输入区域 */}
        <div className="flex-shrink-0 px-6 py-4 border-t border-slate-200/60 dark:border-slate-800/60 backdrop-blur-sm bg-white/70 dark:bg-slate-900/70">
          <ChatInput
            onSend={handleSend}
            disabled={isProcessing || isSending}
          />
        </div>
      </div>
    </main>
  );
}
