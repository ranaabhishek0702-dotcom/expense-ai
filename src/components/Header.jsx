import React from 'react'

export default function Header({ total, expenseCount }) {
  return (
    <header style={{
      padding: '28px 32px 0',
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: 16
    }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
          <div style={{
            width: 32, height: 32,
            background: 'var(--accent)',
            borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 16
          }}>₹</div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 400, letterSpacing: '-0.3px' }}>
            Flo
          </h1>
          <span style={{ fontSize: 12, background: 'var(--accent-bg)', color: 'var(--accent-text)', padding: '2px 8px', borderRadius: 20, fontWeight: 500 }}>
            AI-powered
          </span>
        </div>
        <p style={{ color: 'var(--text-2)', fontSize: 13 }}>
          Your personal finance intelligence
        </p>
      </div>
      {expenseCount > 0 && (
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, color: 'var(--text)' }}>
            ₹{total.toLocaleString()}
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-2)' }}>{expenseCount} expenses tracked</div>
        </div>
      )}
    </header>
  )
}
