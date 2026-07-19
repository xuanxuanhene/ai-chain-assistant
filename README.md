# AI Chain Assistant — MVP Prototype Spec

用自然语言发起链上操作的 AI 助手。

---

## 我要做的最小功能是什么

一个能用自然语言发起链上操作的 Web 界面。用户输入类似 "Send 0.01 ETH to vitalik.eth" 的指令，前端解析意图、调用钱包签名、把交易广播到测试网。整个流程在浏览器里完成，从指令到签名一次点击。

技术栈：Next.js + Viem + wagmi + 规则版意图解析器（预留 LLM 接口位）。

## 谁会使用它

| 角色 | 动机 | 本周是否覆盖 |
|---|---|---|
| Web3 重度用户 | 不想手动填 gas、找合约地址、复制地址 | 是（核心） |
| Web3 新手 | 用说话代替代码操作 | 是 |
| DApp 开发者 | 给自己的合约加自然语言入口 | 暂不覆盖（V2） |

## 用户完成的一个动作

**发送一笔 0.01 ETH 的转账**

1. 用户在输入框写下 `Send 0.01 ETH to vitalik.eth`
2. 解析器返回结构化意图：`{action: "transfer", token: "ETH", amount: "0.01", to: "vitalik.eth"}`
3. 前端做 ENS 反查，拿到地址
4. 调用 MetaMask 弹出签名窗口
5. 用户确认后，交易广播到 Sepolia 测试网
6. 前端显示 tx hash 和 Etherscan 链接

覆盖：自然语言解析、ENS 解析、钱包连接、签名、广播、结果反馈 — 六条最小路径。

## 我需要读哪 1–3 个文档

| 文档 | 用途 | 链接 |
|---|---|---|
| Viem Quickstart | 处理钱包连接、签名、交易发送 | https://viem.sh/docs/getting-started |
| wagmi React Hooks | React/Next.js 中管理钱包状态 | https://wagmi.sh/react/getting-started |
| OpenAI Function Calling | 后续替换 mock 解析器的接口 | https://platform.openai.com/docs/guides/function-calling |

只读 1 个也能跑：先看 Viem Quickstart 就够。

## 本周真实实现什么，哪些可以 mock

**本周真实实现**

- [x] 仓库初始化（Next.js 14 + TypeScript + Tailwind）
- [x] 钱包连接按钮（wagmi + MetaMask）
- [x] 规则版意图解析器
- [x] ENS 反查（viem 内置）
- [x] 交易发送 + Etherscan 链接展示
- [x] Sepolia 测试网部署脚本

**可以 mock**

| 模块 | Mock 方式 | 真实版本何时替换 |
|---|---|---|
| 意图解析 | 关键词正则 + 数字提取 | V2 接入 GPT-4o-mini function calling |
| AI 助手对话 | 静态 FAQ 文案 | V2 接 LLM API |
| 私钥管理 | 用 MetaMask，不托管 | 永远不托管 |
| 链选择器 | 只支持 Sepolia | V2 加 Base、Arbitrum |

## 我如何证明它做出来了

**最小验证标准**：录一段 60 秒以内的屏幕录像，从打开页面到看到 tx hash 为止。

**必须提交**

- 屏幕录像：完整跑通"自然语言 → 签名 → 上链"流程
- Etherscan 截图：交易确认页（Pending → Success）
- 代码仓库：本仓库 GitHub 公开链接

**选做**

- 在线 Demo（Vercel 部署链接）
- 5 条不同指令的解析+执行结果测试报告

**Demo 测试指令**

1、2 跑通 + 3 显示余额 = 及格。

---

## 本周不做什么

- 多链支持（只 Sepolia）
- 代币交换（只转账）
- 私钥导入（只用 MetaMask）
- 移动端适配（桌面优先）
- 中文 UI（英文优先）
- AI 自由对话（只解析结构化指令）

V2 再做。
