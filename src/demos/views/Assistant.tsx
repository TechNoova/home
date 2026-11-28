import { useEffect, useRef, useState } from 'preact/hooks'
import { DEMO } from '@/constants'
import { reply } from '../assistant'
import { state } from '../store'
import { t } from '../text/runtime'

interface Message {
  id: number
  from: 'bot' | 'user'
  text: string
}

export function Assistant() {
  const text = t().assistant
  const [messages, setMessages] = useState<Message[]>([{ id: 0, from: 'bot', text: text.greeting }])
  const [draft, setDraft] = useState('')
  const [typing, setTyping] = useState(false)
  const list = useRef<HTMLDivElement>(null)
  const timer = useRef<number>(0)

  useEffect(() => {
    const el = list.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages, typing])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const ask = (text: string) => {
    const clean = text.trim()
    if (!clean || typing) return
    setMessages((current) => [...current, { id: current.length, from: 'user', text: clean }])
    setDraft('')
    setTyping(true)
    timer.current = window.setTimeout(() => {
      setMessages((current) => [...current, { id: current.length, from: 'bot', text: reply(state.value, clean) }])
      setTyping(false)
    }, DEMO.typingMs)
  }

  return (
    <>
      <div class="d-head">
        <h3>{text.title}</h3>
        <p>{text.subtitle}</p>
      </div>
      <div class="d-chat">
        <div class="d-messages" data-lenis-prevent ref={list} role="log" aria-live="polite" aria-label={text.conversation}>
          {messages.map((message) => (
            <p key={message.id} class={`d-msg ${message.from}`}>
              {message.text}
            </p>
          ))}
          {typing && (
            <p class="d-msg bot" aria-label={text.typing}>
              <span class="d-typing" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </p>
          )}
        </div>
        <div class="d-chips" data-lenis-prevent role="group" aria-label={text.suggestionsLabel}>
          {text.suggestions.map((suggestion) => (
            <button key={suggestion} type="button" class="d-chip" onClick={() => ask(suggestion)}>
              {suggestion}
            </button>
          ))}
        </div>
        <form
          class="d-composer"
          onSubmit={(event) => {
            event.preventDefault()
            ask(draft)
          }}
        >
          <input
            class="d-input"
            placeholder={text.placeholder}
            aria-label={text.questionLabel}
            maxLength={200}
            value={draft}
            onInput={(event) => setDraft((event.currentTarget as HTMLInputElement).value)}
          />
          <button type="submit" class="d-btn primary" disabled={!draft.trim() || typing}>
            {text.send}
          </button>
        </form>
      </div>
      <p class="d-sub" style={{ marginTop: '0.75rem' }}>
        {text.disclaimer}
      </p>
    </>
  )
}
