# AI Chain Assistant

> AI-powered Web3 assistant for the Monad ecosystem.

面向 Monad 生态的 AI 驱动 Web3 智能助手，让你用自然语言就能完成区块链操作。

![Version](https://img.shields.io/badge/version-0.2.0-blueviolet)
![Status](https://img.shields.io/badge/status-🚧%20Under%20Development-yellow)
![License](https://img.shields.io/badge/license-MIT-green)

---

## ✨ 特性

- 💬 **聊天式交互** — 像和朋友聊天一样使用 Web3，无需理解复杂概念
- 🤖 **智能意图识别** — 支持中英文自然语言，自动解析你的操作意图
- 🔍 **交易预览确认** — 执行前展示完整交易信息和风险提示，确认后再发送
- 📊 **实时余额显示** — 自动展示钱包余额和网络状态
- 🛡️ **友好错误解释** — 交易失败时用通俗易懂的语言解释原因和解决方案
- ⚡ **Monad 原生支持** — 专为 Monad 高性能区块链设计
- 🌙 **深色模式** — 完美支持明暗主题切换

---

## 🎯 支持的操作

| 操作 | 示例指令 |
|------|----------|
| **转账 MON** | `给 0x... 转 0.1 MON` / `send 0.01 MON to 0x...` |
| **查询余额** | `我的余额是多少` / `查余额` |
| **更多即将推出** | 兑换、NFT、合约交互... |

---

## 🛠️ 技术栈

| 类别 | 技术 |
|------|------|
| 前端框架 | Next.js 14 (App Router) |
| 开发语言 | TypeScript |
| 样式方案 | Tailwind CSS |
| 钱包集成 | Wagmi v2 |
| 区块链交互 | Viem v2 |
| 目标网络 | Monad Testnet |
| AI 能力 | OpenAI API（可选，无 Key 时使用本地解析器） |
| 状态管理 | React Query (TanStack Query) |

---

## 🚀 快速开始

### 环境要求

- Node.js >= 18
- 浏览器钱包（如 MetaMask、Rabby 等）
- OpenAI API Key（可选，用于更智能的意图识别）

### 安装依赖

```bash
npm install
```

### 配置环境变量

复制 `.env.example` 为 `.env.local` 并按需配置：

```bash
cp .env.example .env.local
```

```env
# 可选：OpenAI API Key，配置后支持更智能的自然语言理解
OPENAI_API_KEY=sk-your-openai-api-key
OPENAI_MODEL=gpt-4o-mini

# 可选：自定义 Monad RPC
NEXT_PUBLIC_MONAD_RPC_URL=https://testnet-rpc.monad.xyz
```

> 💡 **没有 OpenAI API Key 也可以使用！** 项目内置了本地正则解析器，支持常见格式的转账指令。

### 启动开发服务器

```bash
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000) 即可使用。

### 构建生产版本

```bash
npm run build
npm start
```

---

## 📁 项目结构

```
app/
├── api/
│   └── parse/route.ts       # AI 意图解析 API
├── components/
│   ├── ChatInput.tsx        # 聊天输入框
│   ├── MessageBubble.tsx    # 消息气泡组件
│   ├── TransactionPreviewCard.tsx  # 交易预览卡片
│   ├── WalletConnect.tsx    # 钱包连接按钮
│   └── WalletStatus.tsx     # 钱包状态显示
├── lib/
│   ├── parser.ts            # 本地命令解析器
│   ├── transactionUtils.ts  # 交易工具函数
│   ├── transfer.ts          # 转账相关工具
│   └── types.ts             # TypeScript 类型定义
├── fonts/                   # 字体文件
├── globals.css              # 全局样式
├── layout.tsx               # 根布局
├── page.tsx                 # 主页面
└── wagmi.ts                 # Wagmi 配置（Monad 网络）
```

---

## 🌐 Monad 网络配置

| 参数 | 值 |
|------|-----|
| **网络名称** | Monad Testnet |
| **RPC URL** | `https://testnet-rpc.monad.xyz` |
| **Chain ID** | `10143` |
| **货币符号** | MON |
| **区块浏览器** | `https://testnet.monadexplorer.com` |

### 领取测试币

可以通过以下渠道领取 Monad 测试币：
- 官方水龙头：[testnet.monad.xyz](https://testnet.monad.xyz)
- Chainlink Faucet：[faucets.chain.link/monad-testnet](https://faucets.chain.link/monad-testnet)

---

## 🗺️ 路线图

### Phase 1 ✅ （Hackathon MVP - 已完成）

- [x] 项目基础架构
- [x] 钱包连接（Wagmi）
- [x] 聊天式 UI 界面
- [x] 本地命令解析器
- [x] 交易预览与确认
- [x] Monad 测试网支持
- [x] 友好的错误解释
- [x] 余额实时显示

### Phase 2 🔄 （进行中）

- [ ] OpenAI 深度集成
- [ ] AI 驱动的交易解释
- [ ] 风险检测与评分
- [ ] ERC20 代币转账支持
- [ ] 交易历史记录
- [ ] Moss Agent 集成
- [ ] 多动作工作流
- [ ] 更好的移动端适配

### Phase 3 📅 （规划中）

- [ ] Swap 兑换支持
- [ ] NFT 相关操作
- [ ] 智能合约交互
- [ ] 多链支持
- [ ] 浏览器扩展版本

---

## 🤝 为什么选择 Monad?

Monad 是一个高性能、EVM 兼容的 Layer 1 区块链，具备以下优势：

- ⚡ **10,000+ TPS** — 并行交易执行
- 🏎️ **400ms 区块时间** — 亚秒级最终性
- 🔗 **100% EVM 兼容** — 无缝迁移现有合约
- 💰 **极低 Gas 费** — 近乎零成本的交易体验

这些特性让 AI 辅助的区块链应用能够提供流畅、实时的用户体验。

---

## 👥 团队

**Liu Zixuan（萱萱很饿）**

- 产品、运营、用户研究、文档

> 🔍 正在寻找合作伙伴：前端开发者、智能合约开发者、UI/UX 设计师、Web3 Builders

---

## 📄 许可证

MIT License

---

## ⭐ 支持这个项目

如果你觉得这个项目有帮助，欢迎给个 Star ⭐

有任何问题或建议，欢迎提交 Issue 或 PR！
