import { useEffect, useRef, useState } from 'react'
import { knowledge, greetings, thanks, suggestions, refusal } from '../chatKnowledge'

const norm = (s) => ` ${s.toLowerCase().replace(/[^a-z0-9*\s-]/g, ' ').replace(/\s+/g, ' ').trim()} `

function reply(input) {
  const q = norm(input)
  if (q.trim().length < 2) return refusal

  let best = null
  let bestScore = 0
  for (const entry of knowledge) {
    let score = 0
    let hit = false
    for (const k of entry.keys) {
      // whole word/phrase match; plural 's' allowed
      const re = new RegExp(`\\b${k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}s?\\b`)
      if (re.test(q)) {
        hit = true
        score = Math.max(score, k.split(' ').length * 2 + k.length / 10)
      }
    }
    if (hit) score += entry.boost || 0
    if (hit && score > bestScore) {
      bestScore = score
      best = entry
    }
  }
  if (best) return best.answer

  const words = q.trim()
  if (greetings.some((g) => words === g || words.startsWith(g + ' ')))
    return 'Hello, explorer! 👋 Ask me anything about the solar system, planets, orbits or space missions.'
  if (thanks.some((t) => words.includes(t)))
    return 'You\'re welcome! Ask me more about space any time. 🌌'
  return refusal
}

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [typing, setTyping] = useState(false)
  const [text, setText] = useState('')
  const [msgs, setMsgs] = useState([
    { from: 'bot', text: 'Hi! I\'m the Orbital assistant 🪐 Ask me anything about the solar system, orbits or space missions.' },
  ])
  const end = useRef(null)

  useEffect(() => {
    end.current?.scrollIntoView({ behavior: 'smooth' })
  }, [msgs, typing, open])

  const send = (value) => {
    const t = value.trim()
    if (!t || typing) return
    setMsgs((m) => [...m, { from: 'user', text: t }])
    setText('')
    setTyping(true)
    setTimeout(() => {
      setMsgs((m) => [...m, { from: 'bot', text: reply(t) }])
      setTyping(false)
    }, 600)
  }

  return (
    <>
      <button className="chat-fab" onClick={() => setOpen(!open)} aria-label="Toggle chat">
        {open ? '✕' : '🚀'}
      </button>

      {open && (
        <div className="chat glass">
          <div className="chat-head">
            <span className="dot" /> Orbital Assistant
            <small>Solar system only</small>
          </div>

          <div className="chat-body">
            {msgs.map((m, i) => (
              <div key={i} className={`bubble ${m.from}`}>{m.text}</div>
            ))}
            {typing && (
              <div className="bubble bot typing"><i /><i /><i /></div>
            )}
            {msgs.length === 1 && (
              <div className="chips">
                {suggestions.map((s) => (
                  <button key={s} onClick={() => send(s)}>{s}</button>
                ))}
              </div>
            )}
            <div ref={end} />
          </div>

          <form className="chat-input" onSubmit={(e) => { e.preventDefault(); send(text) }}>
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Ask about planets, orbits..."
              maxLength={200}
            />
            <button type="submit" disabled={!text.trim() || typing}>➤</button>
          </form>
        </div>
      )}
    </>
  )
}
