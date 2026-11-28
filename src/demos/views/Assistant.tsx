import { useEffect, useRef, useState } from 'preact/hooks'
import { DEMO } from '@/constants'
import { GREETING, SUGGESTIONS, reply } from '../assistant'
import { state } from '../store'

interface Message {
  id: number
  from: 'bot' | 'user'
  text: string
}

export function Assistant() {
  const [messages, setMessages] = useState<Message[]>([{ id: 0, from: 'bot', text: GREETING }])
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
        <h3>Asistente con tus datos</h3>
        <p>Responde con el inventario, las ventas y el CRM de esta demo.</p>
      </div>
      <div class="d-chat">
        <div class="d-messages" ref={list} role="log" aria-live="polite" aria-label="Conversación">
          {messages.map((message) => (
            <p key={message.id} class={`d-msg ${message.from}`}>
              {message.text}
            </p>
          ))}
          {typing && (
            <p class="d-msg bot" aria-label="Escribiendo">
              <span class="d-typing" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </p>
          )}
        </div>
        <div class="d-chips" role="group" aria-label="Preguntas sugeridas">
          {SUGGESTIONS.map((suggestion) => (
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
            placeholder="Escribe una pregunta"
            aria-label="Pregunta"
            maxLength={200}
            value={draft}
            onInput={(event) => setDraft((event.currentTarget as HTMLInputElement).value)}
          />
          <button type="submit" class="d-btn primary" disabled={!draft.trim() || typing}>
            Enviar
          </button>
        </form>
      </div>
      <p class="d-sub" style={{ marginTop: '0.75rem' }}>
        En esta demo las respuestas se calculan en tu navegador. En producción conectamos un modelo de lenguaje a los
        datos reales de tu empresa.
      </p>
    </>
  )
}
