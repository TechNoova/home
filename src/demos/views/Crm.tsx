import { useState } from 'preact/hooks'
import { formatDate, formatMoney, initials, normalize } from '../format'
import { addCustomer, addNote, setStage, state } from '../store'
import type { Customer, Stage } from '../types'

const STAGES: { id: Stage; label: string }[] = [
  { id: 'lead', label: 'Nuevo' },
  { id: 'proposal', label: 'Propuesta' },
  { id: 'customer', label: 'Cliente' },
  { id: 'inactive', label: 'Inactivo' },
]

const value = (event: Event): string => (event.currentTarget as HTMLInputElement).value
const EMPTY = { name: '', company: '', phone: '', stage: 'lead' as Stage }

export function Crm() {
  const { customers, invoices } = state.value
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<string | null>(null)
  const [form, setForm] = useState(EMPTY)
  const [error, setError] = useState('')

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
        <h3>CRM · embudo de ventas</h3>
        <p>{customers.length} contactos</p>
      </div>

      <form class="d-form" onSubmit={submit} aria-label="Nuevo contacto">
        <label class="d-field">
          <span>Nombre</span>
          <input class="d-input" value={form.name} onInput={(e) => setForm({ ...form, name: value(e) })} />
        </label>
        <label class="d-field">
          <span>Empresa</span>
          <input class="d-input" value={form.company} onInput={(e) => setForm({ ...form, company: value(e) })} />
        </label>
        <label class="d-field">
          <span>Teléfono</span>
          <input
            class="d-input"
            type="tel"
            inputMode="tel"
            value={form.phone}
            onInput={(e) => setForm({ ...form, phone: value(e) })}
          />
        </label>
        <label class="d-field">
          <span>Etapa</span>
          <select class="d-input" value={form.stage} onChange={(e) => setForm({ ...form, stage: value(e) as Stage })}>
            {STAGES.map((stage) => (
              <option key={stage.id} value={stage.id}>
                {stage.label}
              </option>
            ))}
          </select>
        </label>
        <button type="submit" class="d-btn primary">
          Añadir contacto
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
          placeholder="Buscar contacto o empresa"
          aria-label="Buscar contacto"
          value={query}
          onInput={(event) => setQuery(value(event))}
        />
      </div>

      <div class="d-board">
        {STAGES.map((stage) => {
          const column = visible.filter((customer) => customer.stage === stage.id)
          return (
            <section key={stage.id} class="d-column" aria-label={stage.label}>
              <h4>
                {stage.label} <span class="d-sub">{column.length}</span>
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
                      <span class="d-sub">{customer.company || 'Particular'}</span>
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
  const phone = customer.phone.replace(/\D/g, '')

  return (
    <div class="d-detail" id="d-crm-detail">
      <div class="d-head" style={{ marginBottom: '1rem' }}>
        <h3>{customer.name}</h3>
        <label class="d-field" style={{ flexDirection: 'row', alignItems: 'center', gap: '0.5rem' }}>
          <span>Etapa</span>
          <select
            class="d-input"
            style={{ width: 'auto' }}
            value={customer.stage}
            onChange={(event) => setStage(customer.id, value(event) as Stage)}
          >
            {STAGES.map((stage) => (
              <option key={stage.id} value={stage.id}>
                {stage.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div class="d-kpis">
        <div class="d-kpi">
          <span class="d-label">Compras</span>
          <strong>{spent.count}</strong>
        </div>
        <div class="d-kpi">
          <span class="d-label">Total comprado</span>
          <strong>{formatMoney(spent.total)}</strong>
        </div>
        <div class="d-kpi">
          <span class="d-label">Alta</span>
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
          placeholder="Añadir nota de seguimiento"
          aria-label="Nota"
          value={note}
          onInput={(event) => setNote(value(event))}
        />
        <button type="submit" class="d-btn">
          Guardar nota
        </button>
        {phone && (
          <a class="d-btn primary" href={`https://wa.me/${phone}`} target="_blank" rel="noopener">
            WhatsApp
          </a>
        )}
      </form>
      {customer.notes.length > 0 && (
        <ul class="d-log">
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
