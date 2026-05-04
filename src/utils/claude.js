const GROQ_API = 'https://api.groq.com/openai/v1/chat/completions'
const API_KEY = import.meta.env.VITE_GROQ_API_KEY || ''
const MODEL = 'llama-3.3-70b-versatile'

async function groqFetch(systemPrompt, userPrompt, signal, maxTokens = 1500) {
  const res = await fetch(GROQ_API, {
    method: 'POST',
    signal,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${API_KEY}`
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: maxTokens,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ]
    })
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err?.error?.message || `Groq API error ${res.status}`)
  }

  const data = await res.json()
  return data.choices?.[0]?.message?.content || ''
}

export async function analyzeExpensesWithAI(expenses, income, signal) {
  const total = expenses.reduce((s, e) => s + e.amount, 0)
  const byCategory = {}
  for (const e of expenses) {
    byCategory[e.category] = (byCategory[e.category] || 0) + e.amount
  }

  const systemPrompt = `You are a sharp personal finance assistant. You ONLY respond with valid JSON — no markdown, no backticks, no explanation, just raw JSON.`

  const userPrompt = `Analyze these expenses and return ONLY a raw JSON object.

EXPENSE DATA:
- Total spend: ₹${total.toLocaleString()}
- Monthly income: ${income ? `₹${income.toLocaleString()}` : 'not provided'}
- By category: ${JSON.stringify(byCategory)}
- Expenses: ${JSON.stringify(expenses.map(e => ({ name: e.name, amount: e.amount, category: e.category })))}

Return this exact structure:
{
  "summary": "2-sentence summary of their spending personality",
  "score": <number 1-100>,
  "scoreLabel": "<Poor|Fair|Good|Excellent>",
  "topInsight": "the single most important thing they should know",
  "overspending": [
    { "category": "...", "amount": <number>, "reason": "...", "tip": "..." }
  ],
  "savingsOpportunities": [
    { "title": "...", "monthlySaving": <number>, "how": "..." }
  ],
  "recurringExpenses": [
    { "name": "...", "amount": <number>, "verdict": "keep|review|cut", "reason": "..." }
  ],
  "prediction": {
    "nextMonth": <number>,
    "trend": "up|down|stable",
    "reasoning": "..."
  },
  "budgetPlan": {
    "food": <number>,
    "transport": <number>,
    "entertainment": <number>,
    "bills": <number>,
    "savings": <number>,
    "note": "one personalized tip"
  },
  "positives": ["something good", "another positive"]
}`

  const text = await groqFetch(systemPrompt, userPrompt, signal, 1500)

  try {
    const clean = text.replace(/```json|```/g, '').trim()
    return JSON.parse(clean)
  } catch {
    const match = text.match(/\{[\s\S]*\}/)
    if (match) return JSON.parse(match[0])
    throw new Error('Could not parse AI response. Try again.')
  }
}

export async function chatWithAI(messages, expenses, income, signal) {
  const total = expenses.reduce((s, e) => s + e.amount, 0)
  const byCategory = {}
  for (const e of expenses) {
    byCategory[e.category] = (byCategory[e.category] || 0) + e.amount
  }

  const systemPrompt = `You are Flo, a warm and direct personal finance assistant. You have the user's expense data:
Total: ₹${total.toLocaleString()} | Income: ${income ? `₹${income.toLocaleString()}` : 'unknown'}
By category: ${JSON.stringify(byCategory)}
Expenses: ${JSON.stringify(expenses.map(e => ({ name: e.name, amount: e.amount, category: e.category })))}
Be concise, use their actual numbers, keep responses under 150 words.`

  const res = await fetch(GROQ_API, {
    method: 'POST',
    signal,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${API_KEY}`
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 500,
      messages: [{ role: 'system', content: systemPrompt }, ...messages]
    })
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err?.error?.message || `Groq API error ${res.status}`)
  }

  const data = await res.json()
  return data.choices?.[0]?.message?.content || ''
}