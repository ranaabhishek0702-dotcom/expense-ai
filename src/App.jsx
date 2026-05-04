import React, { useState, useRef } from 'react'
import Header from './components/Header.jsx'
import ExpenseInput from './components/ExpenseInput.jsx'
import ChartsPanel from './components/ChartsPanel.jsx'
import InsightsPanel from './components/InsightsPanel.jsx'
import ChatPanel from './components/ChatPanel.jsx'
import { useExpenses } from './hooks/useExpenses.js'
import { analyzeExpensesWithAI } from './utils/claude.js'

export default function App() {
  const { expenses, addExpense, removeExpense, loadSample, clearAll, total, chartData, CATEGORIES, CAT_COLORS } = useExpenses()
  const [income, setIncome] = useState('')
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const abortRef = useRef(null)

  async function handleAnalyze() {
    if (!expenses.length) return
    if (abortRef.current) abortRef.current.abort()
    const controller = new AbortController()
    abortRef.current = controller

    setLoading(true)
    setError(null)

    try {
      const result = await analyzeExpensesWithAI(expenses, income ? parseFloat(income) : null, controller.signal)
      setAnalysis(result)
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header total={total} expenseCount={expenses.length} />

      <main style={{
        flex: 1,
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 320px) minmax(0, 1fr)',
        gap: 16,
        padding: '20px 32px 60px',
        maxWidth: 1100,
        width: '100%',
        alignSelf: 'center',
        alignItems: 'start'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <ExpenseInput
            expenses={expenses}
            addExpense={addExpense}
            removeExpense={removeExpense}
            loadSample={loadSample}
            clearAll={clearAll}
            income={income}
            setIncome={setIncome}
            CATEGORIES={CATEGORIES}
            CAT_COLORS={CAT_COLORS}
            onAnalyze={handleAnalyze}
            loading={loading}
          />
          <ChartsPanel chartData={chartData} total={total} />
        </div>

        <InsightsPanel
          analysis={analysis}
          error={error}
          loading={loading}
        />
      </main>

      <ChatPanel
        expenses={expenses}
        income={income ? parseFloat(income) : null}
        hasAnalysis={!!analysis}
      />
    </div>
  )
}
