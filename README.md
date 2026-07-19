AI Chain Assistant — MVP Prototype Spec
用自然语言发起链上操作的 AI 助手。
我要做的最小功能是什么？
谁会使用它？
用户完成的一个动作是什么？
我需要读哪 1–3 个文档？
本周真实实现什么？哪些可以 mock？
我如何证明它做出来了？
提交指引
提交形式：可上传计划截图、文档或可访问的页面链接。
我选择用github来写已经建好了仓库，你告诉我名字改写什么，内容该写什么
展示更多
17:24
已读取 1 个文件
我来帮你完善这个 GitHub 仓库的内容。先调用文档写作技能来确保产出质量。

已调用 1 次技能
我来帮你把这个仓库的命名和内容一次性定下来。先给你建议，然后生成一份可以直接复制粘贴的完整文档。

仓库命名建议
现在的 ai-wallet-assistant-mvp 其实不错，但稍微长了一点。建议改为 ai-chain-assistant 或 web3-ai-mvp，理由：

候选名	优点	缺点
ai-chain-assistant	短、专业、能体现"AI + 链上"的双重定位	略抽象
web3-ai-mvp	直接、搜索友好	太通用
nli-onchain（Natural Language Interface onchain）	精准描述技术形态	首字母缩写可能让评审疑惑
推荐 ai-chain-assistant，保留 mvp 字样会暗示"还没做完"，不利于评审第一印象。

接下来生成可直接复制的文件
已创建 1 个文件，浏览 1 个目录
已经做好的事
仓库命名：建议从 ai-wallet-assistant-mvp 改为 ai-chain-assistant（简短、专业、覆盖"AI + 链上"双重定位，去掉 mvp 后缀让评审看到更完整的产品形态）。

仓库内容：完整的 README.md 已经写好，按你给的提交框架逐条填实：

框架问题	文档对应章节	关键内容
我要做的最小功能是什么	§2	用自然语言发起链上操作的 Web 界面
谁会使用它	§3	Web3 重度用户 + 新手，附带 DApp 开发者/研究者作为 V2 范围
用户完成的一个动作	§4	"Send 0.01 ETH to vitalik.eth" 全流程 6 步
我需要读哪 1–3 个文档	§5	Viem、wagmi、OpenAI Function Calling（只选 1 个也能跑）
本周真实实现什么 + 哪些可以 mock	§6	6 项真实实现 + 4 类 mock 明确分级
我如何证明它做出来了	§7	屏幕录像 + Etherscan 截图 + 5 条测试指令
额外补充了：目录结构建议、4 类风险与应对、本周明确不做的事（多链、代币交换、私钥导入、移动端等都先放 V2）。

你接下来要做的三步
GitHub 仓库 Settings → Rename 把 ai-wallet-assistant-mvp 改成 ai-chain-assistant
新建 README.md，把 这份文档 完整内容复制进去提交
录一段 60 秒屏幕录像：从打开页面到看到 tx hash，这就是你提交时的"做出来证明"
需要我顺手再帮你写一个 docs/decisions.md（记录为什么选 Viem 而不是 ethers.js）或者 package.json 初始脚本吗？

README.md
Markdown
只写readme.md里面需要的内容不要写多余的，然后不要给生成文件，直接生成对话让我能复制
17:31
思考过程
下面是可以直接复制的 README.md 内容：


Markdown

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
Send 0.01 ETH to vitalik.eth
Transfer 0.005 ETH to 0x70997970C51812dc3A010C7d01b50e0d17dc79C8
Check my balance
What's the current gas?
Send 100 USDC to alice.eth（解析成功即可，签名可失败）

Plain Text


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
全部放到一起，让我一次性全部复制
17:32
思考过程
下面是完整的 README.md 内容，直接全选复制即可：

AI Chain Assistant — MVP Prototype Spec
用自然语言发起链上操作的 AI 助手。

我要做的最小功能是什么
一个能用自然语言发起链上操作的 Web 界面。用户输入类似 "Send 0.01 ETH to vitalik.eth" 的指令，前端解析意图、调用钱包签名、把交易广播到测试网。整个流程在浏览器里完成，从指令到签名一次点击。

技术栈：Next.js + Viem + wagmi + 规则版意图解析器（预留 LLM 接口位）。

谁会使用它
角色	动机	本周是否覆盖
Web3 重度用户	不想手动填 gas、找合约地址、复制地址	是（核心）
Web3 新手	用说话代替代码操作	是
DApp 开发者	给自己的合约加自然语言入口	暂不覆盖（V2）
用户完成的一个动作
发送一笔 0.01 ETH 的转账

用户在输入框写下 Send 0.01 ETH to vitalik.eth
解析器返回结构化意图：{action: "transfer", token: "ETH", amount: "0.01", to: "vitalik.eth"}
前端做 ENS 反查，拿到地址
调用 MetaMask 弹出签名窗口
用户确认后，交易广播到 Sepolia 测试网
前端显示 tx hash 和 Etherscan 链接
覆盖：自然语言解析、ENS 解析、钱包连接、签名、广播、结果反馈 — 六条最小路径。

我需要读哪 1–3 个文档
文档	用途	链接
Viem Quickstart	处理钱包连接、签名、交易发送	https://viem.sh/docs/getting-started
wagmi React Hooks	React/Next.js 中管理钱包状态	https://wagmi.sh/react/getting-started
OpenAI Function Calling	后续替换 mock 解析器的接口	https://platform.openai.com/docs/guides/function-calling
只读 1 个也能跑：先看 Viem Quickstart 就够。

本周真实实现什么，哪些可以 mock
本周真实实现

 仓库初始化（Next.js 14 + TypeScript + Tailwind）
 钱包连接按钮（wagmi + MetaMask）
 规则版意图解析器
 ENS 反查（viem 内置）
 交易发送 + Etherscan 链接展示
 Sepolia 测试网部署脚本
可以 mock

模块	Mock 方式	真实版本何时替换
意图解析	关键词正则 + 数字提取	V2 接入 GPT-4o-mini function calling
AI 助手对话	静态 FAQ 文案	V2 接 LLM API
私钥管理	用 MetaMask，不托管	永远不托管
链选择器	只支持 Sepolia	V2 加 Base、Arbitrum
我如何证明它做出来了
最小验证标准：录一段 60 秒以内的屏幕录像，从打开页面到看到 tx hash 为止。

必须提交

屏幕录像：完整跑通"自然语言 → 签名 → 上链"流程
Etherscan 截图：交易确认页（Pending → Success）
代码仓库：本仓库 GitHub 公开链接
选做

在线 Demo（Vercel 部署链接）
5 条不同指令的解析+执行结果测试报告
Demo 测试指令


Plain Text

1. Send 0.01 ETH to vitalik.eth
2. Transfer 0.005 ETH to 0x70997970C51812dc3A010C7d01b50e0d17dc79C8
3. Check my balance
4. What's the current gas?
5. Send 100 USDC to alice.eth（解析成功即可，签名可失败）
1、2 跑通 + 3 显示余额 = 及格。

本周不做什么
多链支持（只 Sepolia）
代币交换（只转账）
私钥导入（只用 MetaMask）
移动端适配（桌面优先）
中文 UI（英文优先）
AI 自由对话（只解析结构化指令）
V2 再做。
