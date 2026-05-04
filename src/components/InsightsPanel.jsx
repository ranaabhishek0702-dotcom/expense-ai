import React from 'react'
import { TrendingUp, TrendingDown, Minus, AlertTriangle, CheckCircle, Lightbulb, Target } from 'lucide-react'

function ScoreMeter({ score, label }) {
  const color = score >= 75 ? 'var(--green)' : score >= 50 ? 'var(--accent)' : 'var(--red)'
  const bgColor = score >= 75 ? 'var(--green-bg)' : score >= 50 ? 'var(--accent-bg)' : 'var(--red-bg)'
  const circumference = 2 * Math.PI * 40
  const offset = circumference - (score / 100) * circumference

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '16px 0', borderBottom: '1px solid var(--border-2)', marginBottom: 16 }}>
      <div style={{ position: 'relative', width: 90, height: 90, flexShrink: 0 }}>
        <svg width="90" height="90" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx="45" cy="45" r="40" fill="none" stroke="var(--bg-muted)" strokeWidth="6" />
          <circle cx="45" cy="45" r="40" fill="none" stroke={color} strokeWidth="6"
            strokeDasharray={circumference} strokeDashoffset={offset}
            strokeLinecap="round" style={{ transition: 'stroke-dashoffset 1s ease' }} />
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, color }}>{score}</span>
          <span style={{ fontSize: 9, color: 'var(--text-3)', marginTop: -2 }}>/ 100</span>
        </div>
      </div>
      <div>
        <div style={{ fontSize: 13, color: 'var(--text-2)', marginBottom: 3 }}>Financial health</div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, color }}>{label}</div>
        <div style={{ marginTop: 4, fontSize: 12, padding: '3px 10px', background: bgColor, color, borderRadius: 20, display: 'inline-block' }}>
          Health score
        </div>
      </div>
    </div>
  )
}

function Section({ icon, title, children }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10 }}>
        <span style={{ color: 'var(--text-2)' }}>{icon}</span>
        <h3 style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-2)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{title}</h3>
      </div>
      {children}
    </div>
  )
}

function Card({ children, variant = 'default' }) {
  const styles = {
    default: { background: 'var(--bg)', border: '1px solid var(--border-2)' },
    warn: { background: 'var(--red-bg)', border: '1px solid rgba(193,59,59,0.15)' },
    ok: { background: 'var(--green-bg)', border: '1px solid rgba(45,122,79,0.15)' },
    info: { background: 'var(--blue-bg)', border: '1px solid rgba(45,90,138,0.12)' },
    accent: { background: 'var(--accent-bg)', border: '1px solid rgba(193,127,59,0.2)' },
  }
  return (
    <div style={{ ...styles[variant], borderRadius: 'var(--radius-sm)', padding: '12px 14px', marginBottom: 8, fontSize: 13 }}>
      {children}
    </div>
  )
}

export default function InsightsPanel({ analysis, error, loading }) {
  if (loading) return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border-2)',
      borderRadius: 'var(--radius-lg)', padding: 32,
      boxShadow: 'var(--shadow)', textAlign: 'center'
    }}>
      <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
        <div style={{ display: 'flex', gap: 8 }}>
          {[0,1,2].map(i => (
            <div key={i} style={{
              width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)',
              animation: 'pulse 1.2s ease infinite',
              animationDelay: `${i * 0.2}s`
            }} />
          ))}
        </div>
        <div style={{ color: 'var(--text-2)', fontSize: 14 }}>AI is analyzing your expenses...</div>
      </div>
    </div>
  )

  if (error) return (
    <div style={{
      background: 'var(--red-bg)', border: '1px solid rgba(193,59,59,0.2)',
      borderRadius: 'var(--radius-lg)', padding: 20,
      boxShadow: 'var(--shadow)'
    }}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
        <AlertTriangle size={16} color="var(--red)" style={{ flexShrink: 0, marginTop: 1 }} />
        <div>
          <div style={{ fontWeight: 500, color: 'var(--red)', marginBottom: 4, fontSize: 14 }}>Analysis failed</div>
          <div style={{ fontSize: 13, color: 'var(--text-2)' }}>{error}</div>
          <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 6 }}>
            Make sure your API key is set in the .env file as VITE_ANTHROPIC_API_KEY.
          </div>
        </div>
      </div>
    </div>
  )

  if (!analysis) return (
    <div style={{
      background: 'var(--bg-card)', border: '1px dashed var(--border)',
      borderRadius: 'var(--radius-lg)', padding: 40,
      boxShadow: 'var(--shadow)', textAlign: 'center'
    }}>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, marginBottom: 8, color: 'var(--text-2)' }}>
        Ready when you are
      </div>
      <div style={{ fontSize: 13, color: 'var(--text-3)', lineHeight: 1.7 }}>
        Add your expenses and hit <strong style={{ color: 'var(--accent)' }}>Analyze with AI</strong> to get<br />
        personalized insights, spending scores, and savings tips.
      </div>
    </div>
  )

  const a = analysis
  const trendIcon = a.prediction?.trend === 'up'
    ? <TrendingUp size={14} color="var(--red)" />
    : a.prediction?.trend === 'down'
    ? <TrendingDown size={14} color="var(--green)" />
    : <Minus size={14} color="var(--text-3)" />

  const verdictColor = { keep: 'var(--green)', review: 'var(--accent)', cut: 'var(--red)' }
  const verdictBg = { keep: 'var(--green-bg)', review: 'var(--accent-bg)', cut: 'var(--red-bg)' }

  return (
    <div
      className="animate-in"
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-2)',
        borderRadius: 'var(--radius-lg)',
        padding: 24,
        boxShadow: 'var(--shadow)'
      }}>
      <h2 style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-2)', marginBottom: 16, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
        AI Insights
      </h2>

      {a.score && <ScoreMeter score={a.score} label={a.scoreLabel} />}

      {a.summary && (
        <p style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.7, marginBottom: 18, fontStyle: 'italic', borderLeft: '3px solid var(--accent)', paddingLeft: 12 }}>
          {a.summary}
        </p>
      )}

      {a.topInsight && (
        <Section icon={<Lightbulb size={13} />} title="Key insight">
          <Card variant="accent">
            <div style={{ color: 'var(--accent-text)' }}>{a.topInsight}</div>
          </Card>
        </Section>
      )}

      {a.overspending?.length > 0 && (
        <Section icon={<AlertTriangle size={13} />} title="Overspending">
          {a.overspending.map((o, i) => (
            <Card key={i} variant="warn">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontWeight: 500, color: 'var(--text)' }}>{o.category}</span>
                <span style={{ color: 'var(--red)', fontVariantNumeric: 'tabular-nums' }}>₹{o.amount?.toLocaleString()}</span>
              </div>
              <div style={{ color: 'var(--text-2)', marginBottom: 4 }}>{o.reason}</div>
              <div style={{ color: 'var(--green)', fontStyle: 'italic', fontSize: 12 }}>→ {o.tip}</div>
            </Card>
          ))}
        </Section>
      )}

      {a.savingsOpportunities?.length > 0 && (
        <Section icon={<Target size={13} />} title="Savings opportunities">
          {a.savingsOpportunities.map((s, i) => (
            <Card key={i} variant="ok">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                <span style={{ fontWeight: 500, color: 'var(--text)' }}>{s.title}</span>
                <span style={{ color: 'var(--green)', fontVariantNumeric: 'tabular-nums' }}>+₹{s.monthlySaving?.toLocaleString()}/mo</span>
              </div>
              <div style={{ color: 'var(--text-2)', fontSize: 12 }}>{s.how}</div>
            </Card>
          ))}
        </Section>
      )}

      {a.recurringExpenses?.length > 0 && (
        <Section icon={<CheckCircle size={13} />} title="Subscriptions & recurring">
          {a.recurringExpenses.map((r, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: '1px solid var(--border-2)', fontSize: 13 }}>
              <span style={{
                fontSize: 10, padding: '2px 8px', borderRadius: 20, fontWeight: 500,
                background: verdictBg[r.verdict] || 'var(--bg)',
                color: verdictColor[r.verdict] || 'var(--text-2)',
                flexShrink: 0, textTransform: 'uppercase', letterSpacing: '0.04em'
              }}>
                {r.verdict}
              </span>
              <span style={{ flex: 1, color: 'var(--text)' }}>{r.name}</span>
              <span style={{ color: 'var(--text-2)', fontVariantNumeric: 'tabular-nums' }}>₹{r.amount?.toLocaleString()}</span>
            </div>
          ))}
        </Section>
      )}

      {a.prediction && (
        <Section icon={trendIcon} title="Next month prediction">
          <Card variant="info">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ color: 'var(--text-2)', fontSize: 12, marginBottom: 3 }}>Estimated spend</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--text)' }}>₹{a.prediction.nextMonth?.toLocaleString()}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: a.prediction.trend === 'up' ? 'var(--red)' : 'var(--green)' }}>
                {trendIcon}
                {a.prediction.trend}
              </div>
            </div>
            {a.prediction.reasoning && (
              <div style={{ marginTop: 8, fontSize: 12, color: 'var(--text-2)', borderTop: '1px solid var(--border-2)', paddingTop: 8 }}>
                {a.prediction.reasoning}
              </div>
            )}
          </Card>
        </Section>
      )}

      {a.positives?.length > 0 && (
        <Section icon={<CheckCircle size={13} />} title="What you're doing right">
          {a.positives.map((p, i) => (
            <div key={i} style={{ display: 'flex', gap: 8, fontSize: 13, color: 'var(--text-2)', marginBottom: 6 }}>
              <span style={{ color: 'var(--green)', marginTop: 1 }}>✓</span>
              <span>{p}</span>
            </div>
          ))}
        </Section>
      )}

      {a.budgetPlan && (
        <Section icon={<Target size={13} />} title="Recommended budget">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
            {Object.entries(a.budgetPlan).filter(([k]) => k !== 'note').map(([key, val]) => (
              <div key={key} style={{ background: 'var(--bg)', borderRadius: 'var(--radius-sm)', padding: '10px 12px' }}>
                <div style={{ fontSize: 11, color: 'var(--text-3)', textTransform: 'capitalize', marginBottom: 2 }}>{key}</div>
                <div style={{ fontWeight: 500, color: 'var(--text)', fontSize: 14 }}>₹{val?.toLocaleString()}</div>
              </div>
            ))}
          </div>
          {a.budgetPlan.note && (
            <div style={{ marginTop: 10, fontSize: 12, color: 'var(--text-2)', fontStyle: 'italic', padding: '8px 12px', background: 'var(--accent-bg)', borderRadius: 'var(--radius-sm)' }}>
              {a.budgetPlan.note}
            </div>
          )}
        </Section>
      )}
    </div>
  )
}
