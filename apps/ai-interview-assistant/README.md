# 🚀 Rocket.Chat App: AI Smart Mock Interview Assistant

An enterprise **Rocket.Chat App** that brings **AI Technical Mock Interviews**, **LLM Function Calling**, and **STAR Behavioral Evaluation** directly into Rocket.Chat channels.

---

## 🌟 Key Features

- **Slash Command `/mock-interview`**: Launch mock interviews directly inside team channels.
- **LLM Function Calling**: Evaluates candidate answers across Technical Depth, Communication Clarity, STAR format, and Code Efficiency.
- **Probing Follow-Up Generator**: Dynamic multi-turn follow-up questions tailored to technical tools mentioned by candidates.
- **Enterprise Ready**: Designed for the Rocket.Chat Apps Engine (`@rocket.chat/apps-engine`).

---

## 🛠️ Slash Commands

| Command | Action |
| :--- | :--- |
| `/mock-interview start <role>` | Launch a new AI interview session for a target role |
| `/mock-interview evaluate <response>` | Submit answer for instant LLM Function Call evaluation |
| `/mock-interview help` | Show bot help and usage guide |

---

## 💻 Installation Guide

1. Ensure Rocket.Chat Apps Engine CLI is installed: `npm install -g @rocket.chat/apps-cli`
2. Package the app: `rc-apps package`
3. Deploy to your Rocket.Chat server via Administration -> Apps -> Upload App.
