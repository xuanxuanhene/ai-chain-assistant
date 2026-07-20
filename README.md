# AI Chain Assistant

## 项目一句话介绍

AI Chain Assistant 是一个基于自然语言操作区块链的 AI 助手 MVP 原型。用户可以通过输入类似 "Send 0.001 ETH to address" 的自然语言指令，让应用自动解析交易意图，并调用钱包完成链上 ETH 转账。

---

# 如何运行或查看

## 环境要求

开始运行前需要：

- Node.js 18+
- npm
- MetaMask 浏览器钱包
- Sepolia Testnet 测试网络


## 安装依赖

```bash
npm install
```


## 启动开发环境

```bash
npm run dev
```

启动成功后访问：

```
http://localhost:3000
```

---

# 当前完成了什么

## 已完成功能

目前 MVP 已实现：

- ✅ Next.js 14 项目初始化
- ✅ TypeScript 支持
- ✅ Tailwind CSS 配置
- ✅ MetaMask 钱包连接
- ✅ wagmi 钱包状态管理
- ✅ Viem 链上交易调用
- ✅ 自然语言 ETH 转账解析
- ✅ Sepolia 测试网络支持


## 当前完整流程

```
用户输入自然语言指令

        ↓

规则解析器解析交易意图

        ↓

生成结构化交易参数

        ↓

调用 MetaMask 钱包

        ↓

用户签名确认

        ↓

发送 Sepolia 测试网交易

        ↓

返回交易结果
```

---

# 技术方案

## 技术栈

- Next.js 14
- TypeScript
- Tailwind CSS
- wagmi
- Viem
- MetaMask
- Sepolia Testnet


## 项目结构

```
ai-chain-assistant

├── app
│   ├── page.tsx
│   ├── WalletConnect.tsx
│   │
│   └── lib
│       ├── parser.ts
│       └── transfer.ts
│
├── package.json
├── package-lock.json
├── next.config.mjs
└── tsconfig.json
```

---

# 核心功能说明

## 1. 自然语言意图解析

用户输入：

```
Send 0.001 ETH to 0x08827101CA4e49610aFB6aCE73A73B315814fE94
```

解析器转换为结构化数据：

```json
{
  "action": "transfer",
  "token": "ETH",
  "amount": "0.001",
  "to": "0x08827101CA4e49610aFB6aCE73A73B315814fE94"
}
```

当前使用：

```
关键词匹配 + 正则表达式
```

实现最小可运行版本。


---

## 2. 钱包连接

使用 wagmi + MetaMask 实现：

- 连接用户钱包
- 获取账户地址
- 获取当前网络
- 请求用户签名


应用不会保存用户：

- 私钥
- 助记词


保持非托管模式。


---

## 3. ETH 转账

使用 Viem：

```typescript
walletClient.sendTransaction()
```

完成：

- 构造交易
- Gas 计算
- MetaMask 签名
- 广播交易


---

# Mock 数据说明

## 1. AI 意图理解

当前版本：

使用规则解析器模拟 AI 理解能力。

例如：

输入：

```
Send 0.001 ETH to address
```

输出：

```json
{
  "action": "transfer",
  "token": "ETH",
  "amount": "0.001",
  "to": "address"
}
```


未来版本：

接入：

```
OpenAI Function Calling
```

实现更加自然的 AI Agent 交互。


---

## 2. AI 对话能力

当前：

未接入真实 LLM。

只支持固定格式交易指令。


未来：

```
Natural Language

↓

LLM

↓

Function Calling

↓

Blockchain Action
```

---

## 3. 多链支持

当前：

只支持：

```
Sepolia Testnet
```

未来计划支持：

- Base
- Arbitrum
- Optimism


---

# Demo / 验证记录

## 测试指令

输入：

```
Send 0.001 ETH to 0x08827101CA4e49610aFB6aCE73A73B315814fE94
```


执行流程：

```
自然语言输入

↓

解析交易参数

↓

连接钱包

↓

MetaMask 签名

↓

发送交易

↓

返回交易结果
```


---

# 验证材料

当前已有：

- GitHub Repository
- 本地运行环境
- MetaMask 钱包连接
- Sepolia 测试网络交易流程


GitHub:

```
https://github.com/xuanxuanhene/ai-chain-assistant
```

---

# Known Issues

## 1. Sepolia RPC 请求失败

部分情况下交易发送会出现：

```
TransactionExecutionError

InternalRpcError:
Failed to fetch
```

原因：

- RPC 节点请求失败
- 网络连接不稳定


解决方案：

切换备用 RPC：

```
https://rpc.sepolia.org
```


---

## 2. 当前只支持 ETH 转账

暂不支持：

- ERC20 Token
- Token Swap
- NFT 操作
- 智能合约调用
- 多链交易


---

## 3. 自然语言解析能力有限

当前支持格式：

```
Send amount ETH to address
```


复杂表达暂不支持。

例如：

```
Send some ETH to my friend
```

需要未来接入 LLM。


---

# Future Plan

下一阶段计划：

## V2

- 接入 OpenAI Function Calling
- 支持更多自然语言表达
- 支持 ERC20 Token 转账
- 支持更多区块链网络
- 增加交易历史查询


---

# GitHub Repository

https://github.com/xuanxuanhene/ai-chain-assistant
