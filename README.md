# AI Chain Assistant — MVP Prototype

## 项目一句话介绍

AI Chain Assistant 是一个可以通过自然语言发起链上操作的 AI 助手原型。

用户输入类似：

```text
Send 0.001 ETH to 0x...
```

系统会解析用户意图，生成交易参数，并通过钱包完成链上交易。

---

# 1. 项目目标

## 我想做什么

传统 Web3 转账流程：

```
打开钱包
↓
复制地址
↓
填写金额
↓
确认 Gas
↓
发送交易
```

对于新用户来说步骤复杂。

AI Chain Assistant 希望实现：

```
自然语言输入
↓
AI 理解用户意图
↓
生成交易参数
↓
钱包确认签名
↓
完成链上操作
```

让用户可以像使用聊天助手一样完成基础链上操作。

---

# 2. MVP 功能范围

当前实现：

- 用户输入自然语言转账指令
- 解析 ETH 转账意图
- 连接 MetaMask 钱包
- 调用钱包签名
- 发送 Sepolia 测试网交易
- 返回交易结果


示例：

输入：

```text
Send 0.001 ETH to 0x08827101CA4e49610aFB6aCE73A73B315814fE94
```

解析结果：

```json
{
  "action": "transfer",
  "token": "ETH",
  "amount": "0.001",
  "to": "0x08827101CA4e49610aFB6aCE73A73B315814fE94"
}
```

---

# 3. 技术方案

## 技术栈

- Next.js 14
- TypeScript
- React
- Tailwind CSS
- wagmi
- viem
- MetaMask
- Sepolia Testnet


## 项目结构

```
ai-chain-assistant

├── app
│
├── WalletConnect.tsx
│
├── lib
│   ├── parser.ts
│   └── transfer.ts
│
├── wagmi.ts
│
├── page.tsx
│
└── layout.tsx
```

---

# 4. 核心流程

用户输入：

```
Send 0.001 ETH to address
```

↓

规则解析器：

```typescript
{
 action: "transfer",
 amount: "0.001",
 token: "ETH",
 to: "address"
}
```

↓

调用 viem：

```typescript
walletClient.sendTransaction()
```

↓

MetaMask 弹出签名

↓

发送到 Sepolia 测试网络

---

# 5. 文档学习与 AI Collaboration Log

## 核心参考文档

Viem Quickstart:

https://viem.sh/docs/getting-started


wagmi React:

https://wagmi.sh/react/getting-started


OpenAI Function Calling:

https://platform.openai.com/docs/guides/function-calling


---

# 6. AI 帮助理解了什么

AI 辅助理解：

## 1. viem

学习：

- 如何创建 wallet client
- 如何发送交易
- 如何处理交易参数


## 2. wagmi

学习：

- React 中的钱包连接方式
- 钱包状态管理
- Chain 配置


## 3. Web3 交易流程

理解：

```
用户输入
↓
交易参数生成
↓
钱包签名
↓
广播交易
↓
区块确认
```

---

# 7. AI 生成的代码骨架

AI 生成：

## 钱包连接模块

功能：

- 连接 MetaMask
- 获取用户地址


## 转账模块

功能：

- 接收交易参数
- 调用 viem sendTransaction


## 解析模块

功能：

- 从自然语言提取：

```
amount
token
receiver
```

---

# 8. 我人工修改了什么

AI 初始代码基础上，我进行了修改：

## 1. 调整项目结构

增加：

```
app/lib/parser.ts
app/lib/transfer.ts
```

分别负责：

- 指令解析
- 链上交易


---

## 2. 修改网络配置

调整为：

```
Sepolia Testnet

Chain ID:
11155111
```

用于测试链交易。

---

## 3. 修改交易逻辑

加入：

- ETH 金额转换
- 地址校验
- 钱包签名流程


---

## 4. 增加错误处理

处理：

- 网络错误
- RPC 请求失败
- 地址格式错误

---

# 9. 当前完成情况

## 已完成

✅ GitHub 仓库创建

✅ Next.js 项目初始化

✅ TypeScript 配置

✅ wagmi + viem 集成

✅ MetaMask 钱包连接

✅ 自然语言 ETH 转账解析

✅ Sepolia 网络配置

✅ 交易发送流程


---

# 10. 如何运行

## 安装依赖

```bash
npm install
```


## 启动项目

```bash
npm run dev
```


访问：

```
http://localhost:3000
```

---

# 11. Demo 证明材料

GitHub:

https://github.com/xuanxuanhene/ai-chain-assistant


运行方式：

```
npm run dev
```


测试流程：

1. 打开网页

2. 连接 MetaMask

3. 输入：

```
Send 0.001 ETH to 0x...
```

4. 点击解析

5. 钱包确认交易


---

# 12. Known Issues

## 1. Sepolia RPC 稳定性问题

部分情况下出现：

```
TransactionExecutionError

InternalRpcError:
Failed to fetch
```


原因：

测试 RPC 节点请求失败。

解决方向：

- 增加备用 RPC
- 增加重试机制


---

## 2. AI 能力暂未接入

当前：

```
规则解析器
```

通过关键词和正则完成。


未来：

接入：

- GPT Function Calling
- AI Agent Framework


---

## 3. 功能范围限制

当前只支持：

```
ETH Transfer
```

暂不支持：

- ERC20 Token
- Swap
- 多链操作
- 移动端


---

# 13. Week 3 开发角色

## 目标角色

Web3 AI Agent Developer


## 可以继续承担：

### 1. Web3 前端开发

负责：

- 钱包交互优化
- 交易状态展示
- 用户体验提升


### 2. AI Agent 开发

负责：

- LLM 接入
- Function Calling
- Tool 调用设计


### 3. 测试与文档

负责：

- Demo 测试
- 使用教程
- 开源文档维护


---

# 14. 总结

AI Chain Assistant 已完成 MVP 第一阶段：

```
自然语言输入
        ↓
意图解析
        ↓
钱包连接
        ↓
交易签名
        ↓
链上操作
```


当前版本证明了：

用户可以通过自然语言完成基础 Web3 操作。

下一阶段将继续扩展：

- 更强 AI 理解能力
- 多链支持
- 更多链上操作