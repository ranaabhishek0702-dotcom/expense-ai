import React, { useState, useRef, useEffect } from 'react'
import { Send, X, MessageCircle } from 'lucide-react'
import { chatWithAI } from '../utils/claude.js'

export default function ChatPanel({ expenses, income, hasAnalysis }) {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)
  const abortRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  async function send(text) {
    const userMsg = text || input.trim()
    if (!userMsg || loading) return
    setInput('')

    const newMessages = [...messages, { role: 'user', content: userMsg }]
    setMessages(newMessages)
    setLoading(true)

    const controller = new AbortController()
    abortRef.current = controller

    try {
      const reply = await chatWithAI(newMessages, expenses, income, controller.signal)
      setMessages(prev => [...prev, { role: 'assistant', content: reply }])
    } catch (err) {
      if (err.name !== 'AbortError') {
        setMessages(prev => [...prev, { role: 'assistant', content: `Sorry, something went wrong: ${err.message}` }])
      }
    } finally {
      setLoading(false)
    }
  }

  const QUICK_QUESTIONS = [
    'Where can I cut spending most?',
    'Give me a 3-month savings plan',
    'How does my food spend compare to average?',
    'Which subscriptions should I cancel?',
  ]

  if (!open) return (
    <button
      onClick={() => setOpen(true)}
      style={{
        position: 'fixed', bottom: 24, right: 24,
        background: 'var(--text)', color: '#fff',
        border: 'none', borderRadius: 50,
        padding: '12px 20px',
        display: 'flex', alignItems: 'center', gap: 8,
        fontSize: 14, fontWeight: 500,
        boxShadow: 'var(--shadow-lg)',
        zIndex: 100
      }}
    >
      <MessageCircle size={16} />
      Ask Flo
    </button>
  )

  return (
    <div style={{
      position: 'fixed', bottom: 24, right: 24,
      width: 340, height: 500,
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-lg)',
      display: 'flex', flexDirection: 'column',
      zIndex: 100, overflow: 'hidden'
    }}>
      <div style={{
        padding: '14px 16px',
        borderBottom: '1px solid var(--border-2)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        <div>
          <div style={{ fontWeight: 500, fontSize: 14 }}>Ask Flo</div>
          <div style={{ fontSize: 11, color: 'var(--text-3)' }}>AI financial assistant</div>
        </div>
        <button onClick={() => setOpen(false)} style={{ background: 'none', color: 'var(--text-2)', padding: 4, display: 'flex' }}>
          <X size={16} />
        </button>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {messages.length === 0 && (
          <div>
            <div style={{ fontSize: 13, color: 'var(--text-2)', marginBottom: 12 }}>
              {hasAnalysis
                ? "I've analyzed your expenses. Ask me anything!"
                : "Add expenses and analyze first for best results. Or ask me anything about personal finance."}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {QUICK_QUESTIONS.map(q => (
                <button key={q} onClick={() => send(q)} style={{
                  background: 'var(--bg)', border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-sm)', padding: '8px 12px',
                  fontSize: 12, color: 'var(--text-2)', textAlign: 'left', lineHeight: 1.4
                }}>
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m, i) => (
          <div key={i} style={{
            alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
            maxWidth: '88%'
          }}>
            <div style={{
              background: m.role === 'user' ? 'var(--text)' : 'var(--bg)',
              color: m.role === 'user' ? '#fff' : 'var(--text)',
              border: m.role === 'user' ? 'none' : '1px solid var(--border-2)',
              borderRadius: m.role === 'user' ? '12px 12px 4px 12px' : '12px 12px 12px 4px',
              padding: '9px 12px',
              fontSize: 13, lineHeight: 1.5, whiteSpace: 'pre-wrap'
            }}>
              {m.content}
            </div>
          </div>
        ))}

        {loading && (
          <div style={{ alignSelf: 'flex-start' }}>
            <div style={{
              background: 'var(--bg)', border: '1px solid var(--border-2)',
              borderRadius: '12px 12px 12px 4px', padding: '10px 14px',
              display: 'flex', gap: 5
            }}>
              {[0,1,2].map(i => (
                <div key={i} style={{
                  width: 6, height: 6, borderRadius: '50%', background: 'var(--text-3)',
                  animation: 'pulse 1.2s ease infinite', animationDelay: `${i*0.2}s`
                }} />
              ))}
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      <div style={{ padding: '10px 12px', borderTop: '1px solid var(--border-2)', display: 'flex', gap: 8 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && !e.shiftKey && send()}
          placeholder="Ask about your finances..."
          style={{ flex: 1, padding: '8px 12px', fontSize: 13 }}
        />
        <button
          onClick={() => send()}
          disabled={!input.trim() || loading}
          style={{
            background: input.trim() && !loading ? 'var(--text)' : 'var(--bg-muted)',
            color: input.trim() && !loading ? '#fff' : 'var(--text-3)',
            border: 'none', borderRadius: 'var(--radius-sm)',
            padding: '8px 12px', display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}
        >
          <Send size={14} />
        </button>
      </div>
    </div>
  )
}
