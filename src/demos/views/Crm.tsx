import { useState } from 'preact/hooks'
import { formatDate, formatMoney, initials, normalize } from '../format'
import { addCustomer, addNote, setStage, state } from '../store'
import { inputValue } from '../ui/input'
import type { Customer, Stage } from '../types'
import { fill, t } from '../text/runtime'

const STAGES: Stage[] = ['lead', 'proposal', 'customer', 'inactive']

const EMPTY = { name: '', company: '', phone: '', stage: 'lead' as Stage }

export function Crm() {
  const { customers, invoices } = state.value
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<string | null>(null)
  const [form, setForm] = useState(EMPTY)
  const [error, setError] = useState('')
  const text = t().crm

  const visible = customers.filter((customer) =>
    normalize(`${customer.name} ${customer.company}`).includes(normalize(query)),
  )
  const current = customers.find((customer) => customer.id === selected) ?? null

  const submit = (event: Event) => {
    event.preventDefault()
    const result = addCustomer(form)
    if (!result.ok) {
      setError(result.error)
      return
    }
    setForm(EMPTY)
    setError('')
    setSelected(result.value.id)
  }

  return (
    <>
      <div class="d-head">
        <h3>{text.title}</h3>
        <p>{fill(text.contacts, { count: customers.length })}</p>
      </div>

      <form class="d-form" onSubmit={submit} aria-label={text.newContact}>
        <label class="d-field">
          <span>{text.name}</span>
          <input class="d-input" value={form.name} onInput={(e) => setForm({ ...form, name: inputValue(e) })} />
        </label>
        <label class="d-field">
          <span>{text.company}</span>
          <input class="d-input" value={form.company} onInput={(e) => setForm({ ...form, company: inputValue(e) })} />
        </label>
        <label class="d-field">
          <span>{text.phone}</span>
          <input
            class="d-input"
            type="tel"
            inputMode="tel"
            value={form.phone}
            onInput={(e) => setForm({ ...form, phone: inputValue(e) })}
          />
        </label>
        <label class="d-field">
          <span>{text.stage}</span>
          <select class="d-input" value={form.stage} onChange={(e) => setForm({ ...form, stage: inputValue(e) as Stage })}>
            {STAGES.map((stage) => (
              <option key={stage} value={stage}>
                {text.stages[stage]}
              </option>
            ))}
          </select>
        </label>
        <button type="submit" class="d-btn primary">
          {text.addContact}
        </button>
        {error && (
          <p class="d-error" role="alert">
            {error}
          </p>
        )}
      </form>

      <div class="d-toolbar">
        <input
          class="d-input"
          type="search"
          placeholder={text.searchPlaceholder}
          aria-label={text.searchLabel}
          value={query}
          onInput={(event) => setQuery(inputValue(event))}
        />
      </div>

      <div class="d-board" data-lenis-prevent>
        {STAGES.map((stage) => {
          const column = visible.filter((customer) => customer.stage === stage)
          return (
            <section key={stage} class="d-column" aria-label={text.stages[stage]}>
              <h4>
                {text.stages[stage]} <span class="d-sub">{column.length}</span>
              </h4>
              {column.map((customer) => (
                <button
                  key={customer.id}
                  type="button"
                  class="d-contact"
                  aria-expanded={selected === customer.id}
                  aria-controls="d-crm-detail"
                  onClick={() => setSelected(selected === customer.id ? null : customer.id)}
                >
                  <span style={{ display: 'flex', gap: '0.625rem', alignItems: 'center' }}>
                    <span class="d-avatar" aria-hidden="true">
                      {initials(customer.name)}
                    </span>
                    <span>
                      {customer.name}
                      <span class="d-sub">{customer.company || t().common.private}</span>
                    </span>
                  </span>
                </button>
              ))}
            </section>
          )
        })}
      </div>

      {current && <Detail customer={current} spent={spentBy(current, invoices)} />}
    </>
  )
}

function spentBy(customer: Customer, invoices: { customerId: string; total: number }[]) {
  const mine = invoices.filter((invoice) => invoice.customerId === customer.id)
  return { count: mine.length, total: mine.reduce((sum, invoice) => sum + invoice.total, 0) }
}

function Detail({ customer, spent }: { customer: Customer; spent: { count: number; total: number } }) {
  const [note, setNote] = useState('')
  const text = t().crm
  const phone = customer.phone.replace(/\D/g, '')

  return (
    <div class="d-detail" id="d-crm-detail">
      <div class="d-head" style={{ marginBottom: '1rem' }}>
        <h3>{customer.name}</h3>
        <label class="d-field" style={{ flexDirection: 'row', alignItems: 'center', gap: '0.5rem' }}>
          <span>{text.stage}</span>
          <select
            class="d-input"
            style={{ width: 'auto' }}
            value={customer.stage}
            onChange={(event) => setStage(customer.id, inputValue(event) as Stage)}
          >
            {STAGES.map((stage) => (
              <option key={stage} value={stage}>
                {text.stages[stage]}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div class="d-kpis">
        <div class="d-kpi">
          <span class="d-label">{text.purchases}</span>
          <strong>{spent.count}</strong>
        </div>
        <div class="d-kpi">
          <span class="d-label">{text.spent}</span>
          <strong>{formatMoney(spent.total)}</strong>
        </div>
        <div class="d-kpi">
          <span class="d-label">{text.since}</span>
          <strong>{formatDate(customer.createdAt)}</strong>
        </div>
      </div>
      <form
        class="d-toolbar"
        onSubmit={(event) => {
          event.preventDefault()
          addNote(customer.id, note)
          setNote('')
        }}
      >
        <input
          class="d-input"
          placeholder={text.notePlaceholder}
          aria-label={text.noteLabel}
          value={note}
          onInput={(event) => setNote(inputValue(event))}
        />
        <button type="submit" class="d-btn">
          {text.saveNote}
        </button>
        {phone && (
          <a class="d-btn primary" href={`https://wa.me/${phone}`} target="_blank" rel="noopener">
            WhatsApp
          </a>
        )}
      </form>
      {customer.notes.length > 0 && (
        <ul class="d-log" data-lenis-prevent>
          {customer.notes.map((item) => (
            <li key={item.at}>
              <time dateTime={item.at}>{formatDate(item.at)}</time>
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
