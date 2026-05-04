import React, { useState } from 'react'
import { Plus, Trash2, Sparkles } from 'lucide-react'

export default function ExpenseInput({ expenses, addExpense, removeExpense, loadSample, clearAll, income, setIncome, CATEGORIES, CAT_COLORS, onAnalyze, loading }) {
  const [name, setName] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('Food')

  function handleAdd(e) {
    e.preventDefault()
    if (!name.trim() || !amount || isNaN(parseFloat(amount))) return
    addExpense(name.trim(), amount, category)
    setName('')
    setAmount('')
  }

  const catDot = (cat) => (
    <span style={{
      display: 'inline-block', width: 7, height: 7,
      borderRadius: '50%', background: CAT_COLORS[cat] || '#888',
      marginRight: 5, flexShrink: 0
    }} />
  )

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border-2)',
      borderRadius: 'var(--radius-lg)',
      padding: 24,
      boxShadow: 'var(--shadow)'
    }}>
      <h2 style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-2)', marginBottom: 16, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
        Track Expenses
      </h2>

      <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Expense name (e.g. Netflix, Groceries)"
        />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <input
            type="number"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            placeholder="Amount (₹)"
            min="0"
            step="1"
          />
          <select value={category} onChange={e => setCategory(e.target.value)}>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <button type="submit" style={{
          background: 'var(--text)',
          color: '#fff',
          padding: '10px 16px',
          borderRadius: 'var(--radius-sm)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          fontSize: 14
        }}>
          <Plus size={15} /> Add Expense
        </button>
      </form>

      <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--border-2)' }}>
        <label style={{ display: 'block', fontSize: 13, color: 'var(--text-2)', marginBottom: 6 }}>
          Monthly income <span style={{ color: 'var(--text-3)' }}>(optional)</span>
        </label>
        <input
          type="number"
          value={income}
          onChange={e => setIncome(e.target.value)}
          placeholder="₹ your monthly income"
        />
      </div>

      {expenses.length === 0 ? (
        <button
          onClick={loadSample}
          style={{
            width: '100%', marginTop: 12, padding: '9px 16px',
            background: 'var(--accent-bg)', color: 'var(--accent-text)',
            border: '1px dashed var(--accent)', borderRadius: 'var(--radius-sm)',
            fontSize: 13
          }}
        >
          Load sample data to explore
        </button>
      ) : (
        <>
          <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 280, overflowY: 'auto' }}>
            {expenses.map(e => (
              <div key={e.id} style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '8px 10px',
                background: 'var(--bg)',
                borderRadius: 'var(--radius-sm)',
                fontSize: 13
              }}>
                {catDot(e.category)}
                <span style={{ flex: 1, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{e.name}</span>
                <span style={{ color: 'var(--text-2)', fontVariantNumeric: 'tabular-nums', flexShrink: 0 }}>₹{e.amount.toLocaleString()}</span>
                <button
                  onClick={() => removeExpense(e.id)}
                  style={{ background: 'none', padding: 3, color: 'var(--text-3)', display: 'flex', alignItems: 'center' }}
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>

          <button
            onClick={onAnalyze}
            disabled={loading}
            style={{
              width: '100%', marginTop: 14,
              padding: '12px 16px',
              background: loading ? 'var(--accent-bg)' : 'var(--accent)',
              color: loading ? 'var(--accent-text)' : '#fff',
              borderRadius: 'var(--radius-sm)',
              fontSize: 14, fontWeight: 500,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7
            }}
          >
            {loading ? (
              <>
                <span style={{ width: 14, height: 14, border: '2px solid var(--accent-text)', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.7s linear infinite', display: 'inline-block' }} />
                Analyzing...
              </>
            ) : (
              <><Sparkles size={15} /> Analyze with AI</>
            )}
          </button>

          <button
            onClick={clearAll}
            style={{ width: '100%', marginTop: 8, padding: '8px', background: 'none', color: 'var(--text-3)', fontSize: 12 }}
          >
            Clear all
          </button>
        </>
      )}
    </div>
  )
}
