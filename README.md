# Flo — AI Expense Analyzer

A personal finance app powered by Claude AI. Track expenses, get smart insights, and chat with an AI financial assistant.

## Features

- **Expense tracking** — Add, categorize, and manage expenses with localStorage persistence
- **Visual charts** — Donut + bar chart breakdown by category
- **AI analysis** — Claude analyzes your spending patterns, flags overspending, detects recurring expenses, and predicts next month's spend
- **Financial health score** — 0–100 score with personalized feedback  
- **Savings opportunities** — Concrete, actionable suggestions with estimated monthly savings
- **Budget plan** — AI-generated recommended budget based on your actual spend
- **AI chat** — Ask Flo anything about your finances in a floating chat panel

## Setup

1. **Clone and install**
   ```bash
   cd expense-ai
   npm install
   ```

2. **Add your API key**
   ```bash
   cp .env.example .env
   # Edit .env and add your Anthropic API key
   ```
   Get your key at [console.anthropic.com](https://console.anthropic.com)

3. **Run**
   ```bash
   npm run dev
   # Open http://localhost:3000
   ```

4. **Build for production**
   ```bash
   npm run build
   npm run preview
   ```

## Project structure

```
src/
  components/
    Header.jsx         — App header with total spend
    ExpenseInput.jsx   — Add/remove expenses form
    ChartsPanel.jsx    — Donut + bar charts (Recharts)
    InsightsPanel.jsx  — AI analysis display
    ChatPanel.jsx      — Floating AI chat widget
  hooks/
    useExpenses.js     — Expense state + localStorage
  utils/
    claude.js          — Anthropic API calls
  App.jsx              — Root layout
  main.jsx             — Entry point
  index.css            — Global styles + design tokens
```

## How the AI integration works

### Expense Analysis (`analyzeExpensesWithAI`)
Sends all expense data to Claude with a structured prompt requesting JSON output covering: financial health score, overspending alerts, savings opportunities, subscription verdicts, next-month prediction, and a budget plan.

### AI Chat (`chatWithAI`)
Multi-turn conversation with a system prompt that includes the user's full expense context. Claude has access to all data and can answer follow-up questions in context.

## Notes

- Your API key is sent directly from the browser to Anthropic. For production, proxy requests through your own backend.
- Expense data is stored in browser localStorage only — nothing is sent to any server except the Anthropic API during analysis.
