# AI Chain Assistant

> AI-powered Web3 assistant for the Monad ecosystem.

## Overview

AI Chain Assistant is a Web3 AI assistant designed to simplify blockchain interactions through natural language. Instead of manually navigating wallets, networks, and transaction details, users can simply describe what they want to do, and the assistant guides them through the process.

This project is being developed as a prototype for the **Monad Playground Hackathon**.

---

## Problem

New Web3 users often encounter difficulties when interacting with blockchain applications:

- Confusing wallet setup and connection
- Network switching between chains
- Understanding gas fees and transaction signing
- Fear of making irreversible mistakes
- Difficulty interpreting blockchain error messages

These barriers prevent many beginners from exploring the Monad ecosystem confidently.

---

## Solution

AI Chain Assistant translates natural language into understandable blockchain actions.

Example:

> "Send 0.01 MON to Alice."

The assistant will:

- Understand the user's intent
- Check wallet connection
- Verify the current Monad network
- Explain the transaction before execution
- Ask for confirmation
- Execute or simulate the transaction
- Return a clear success or error message

---

## Target Users

- Web3 beginners
- First-time Monad users
- Users unfamiliar with blockchain wallets
- Developers demonstrating Monad applications

---

## MVP Features

- Wallet connection
- Natural language command input
- AI intent parsing
- Transaction preview
- Monad Testnet interaction (or simulation)
- Friendly transaction explanations

---

## Tech Stack

| Category | Technology |
|----------|------------|
| Frontend | Next.js 14 |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Wallet | Wagmi |
| Blockchain | Viem |
| Network | Monad Testnet |
| AI | OpenAI API |
| Future Integration | Moss Protocol |

---

## Project Structure

```
app/
components/
public/
README.md
package.json
```

---

## Roadmap

### Phase 1 (Hackathon MVP)

- [x] Project setup
- [x] Wallet connection
- [x] Basic UI
- [ ] Natural language parser
- [ ] Transaction preview
- [ ] Monad testnet demo

### Phase 2

- [ ] AI-powered transaction explanation
- [ ] Risk detection
- [ ] Moss Agent integration
- [ ] Multi-action workflow
- [ ] Better user experience

---

## Why Monad?

Monad offers high-performance EVM compatibility and low-latency execution, making it an excellent platform for AI-assisted blockchain applications.

Our goal is to reduce the learning curve for new users and improve the onboarding experience within the Monad ecosystem.

---

## Future Moss Integration

We plan to integrate **Moss** as the AI agent layer to:

- Explain blockchain transactions
- Simulate operations before execution
- Interpret blockchain errors
- Assist users throughout the transaction workflow

---

## Team

**Liu Zixuan**

Role:

- Product
- Operations
- User Research
- Documentation

Currently looking for:

- Frontend Developers
- Smart Contract Developers
- UI/UX Designers
- Web3 Builders

---

## Status

🚧 This project is currently under active development for the Monad Playground Hackathon.

---

## License

MIT License
