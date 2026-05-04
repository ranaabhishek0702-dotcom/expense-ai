import React from 'react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const d = payload[0]
  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, padding: '8px 12px', fontSize: 13, boxShadow: 'var(--shadow)' }}>
      <div style={{ fontWeight: 500 }}>{d.name || d.payload?.name}</div>
      <div style={{ color: 'var(--text-2)' }}>₹{(d.value || d.payload?.value)?.toLocaleString()}</div>
    </div>
  )
}

export default function ChartsPanel({ chartData, total }) {
  if (!chartData.length) return null

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border-2)',
      borderRadius: 'var(--radius-lg)',
      padding: 24,
      boxShadow: 'var(--shadow)'
    }}>
      <h2 style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-2)', marginBottom: 20, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
        Spending Breakdown
      </h2>

      <div style={{ height: 200, position: 'relative', marginBottom: 16 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={chartData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value" paddingAngle={2}>
              {chartData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center', pointerEvents: 'none' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 20 }}>₹{(total / 1000).toFixed(1)}k</div>
          <div style={{ fontSize: 11, color: 'var(--text-3)' }}>total</div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {chartData.map(d => (
          <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
            <span style={{ width: 8, height: 8, borderRadius: 2, background: d.fill, flexShrink: 0 }} />
            <span style={{ flex: 1, color: 'var(--text-2)' }}>{d.name}</span>
            <span style={{ color: 'var(--text)', fontVariantNumeric: 'tabular-nums' }}>₹{d.value.toLocaleString()}</span>
            <span style={{ minWidth: 34, textAlign: 'right', color: 'var(--text-3)', fontSize: 12 }}>{d.pct}%</span>
          </div>
        ))}
      </div>

      {chartData.length > 1 && (
        <div style={{ marginTop: 20, height: 140 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
              <CartesianGrid vertical={false} stroke="var(--border-2)" />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'var(--text-3)' }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {chartData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  )
}
