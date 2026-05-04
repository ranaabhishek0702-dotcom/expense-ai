import { useState, useCallback } from 'react'

const CATEGORIES = ['Food', 'Transportation', 'Bills', 'Entertainment', 'Shopping', 'Health', 'Other']

const CAT_COLORS = {
  Food: '#e8a838',
  Transportation: '#4285c8',
  Bills: '#d94f4f',
  Entertainment: '#8b72d4',
  Shopping: '#c45c8a',
  Health: '#2d9e6b',
  Other: '#8a8780'
}

const SAMPLE_DATA = [
  { id: '1', name: 'Groceries', amount: 3200, category: 'Food' },
  { id: '2', name: 'Zomato orders', amount: 1800, category: 'Food' },
  { id: '3', name: 'Dining out', amount: 2100, category: 'Food' },
  { id: '4', name: 'Uber rides', amount: 900, category: 'Transportation' },
  { id: '5', name: 'Metro card', amount: 400, category: 'Transportation' },
  { id: '6', name: 'Netflix', amount: 649, category: 'Entertainment' },
  { id: '7', name: 'Spotify', amount: 119, category: 'Entertainment' },
  { id: '8', name: 'Electricity bill', amount: 1400, category: 'Bills' },
  { id: '9', name: 'Internet', amount: 799, category: 'Bills' },
  { id: '10', name: 'Gym membership', amount: 1200, category: 'Health' },
  { id: '11', name: 'Clothes', amount: 2600, category: 'Shopping' },
  { id: '12', name: 'Books', amount: 450, category: 'Entertainment' },
]

function loadFromStorage() {
  try {
    const saved = localStorage.getItem('flo-expenses')
    return saved ? JSON.parse(saved) : []
  } catch { return [] }
}

function saveToStorage(expenses) {
  try { localStorage.setItem('flo-expenses', JSON.stringify(expenses)) } catch {}
}

export function useExpenses() {
  const [expenses, setExpenses] = useState(() => loadFromStorage())

  const addExpense = useCallback((name, amount, category) => {
    const e = { id: Date.now().toString(), name, amount: parseFloat(amount), category }
    setExpenses(prev => {
      const next = [...prev, e]
      saveToStorage(next)
      return next
    })
  }, [])

  const removeExpense = useCallback((id) => {
    setExpenses(prev => {
      const next = prev.filter(e => e.id !== id)
      saveToStorage(next)
      return next
    })
  }, [])

  const loadSample = useCallback(() => {
    setExpenses(SAMPLE_DATA)
    saveToStorage(SAMPLE_DATA)
  }, [])

  const clearAll = useCallback(() => {
    setExpenses([])
    saveToStorage([])
  }, [])

  const total = expenses.reduce((s, e) => s + e.amount, 0)

  const byCategory = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount
    return acc
  }, {})

  const chartData = Object.entries(byCategory)
    .sort((a, b) => b[1] - a[1])
    .map(([name, value]) => ({
      name,
      value,
      pct: total > 0 ? Math.round((value / total) * 100) : 0,
      fill: CAT_COLORS[name] || CAT_COLORS.Other
    }))

  return { expenses, addExpense, removeExpense, loadSample, clearAll, total, byCategory, chartData, CATEGORIES, CAT_COLORS }
}
