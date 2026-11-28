import { useState } from 'preact/hooks'
import { formatDate, formatMoney } from '../format'
import { addEntry, removeEntry, state } from '../store'
import { inputValue } from '../ui/input'
import type { EntryType } from '../types'
import { t } from '../text/runtime'

type Filter = 'all' | EntryType

const FILTERS: Filter[] = ['all', 'income', 'expense']

const EMPTY = { concept: '', category: '', amount: '', type: 'expense' as EntryType }

export function Accounting() {
  const { ledger } = state.value
  const [filter, setFilter] = useState<Filter>('all')
  const [form, setForm] = useState(EMPTY)
  const [error, setError] = useState('')
  const text = t().accounting

  const income = ledger.filter((e) => e.type === 'income').reduce((sum, e) => sum + e.amount, 0)
  const expense = ledger.filter((e) => e.type === 'expense').reduce((sum, e) => sum + e.amount, 0)
  const result = income - expense
  const margin = income ? Math.round((result / income) * 100) : 0

  const byCategory = new Map<string, number>()
  for (const entry of ledger) {
    if (entry.type === 'expense') byCategory.set(entry.category, (byCategory.get(entry.category) ?? 0) + entry.amount)
  }
  const categories = [...byCategory.entries()].sort((a, b) => b[1] - a[1])
  const categoryMax = categories[0]?.[1] ?? 1
  const visible = ledger.filter((entry) => filter === 'all' || entry.type === filter)

  const submit = (event: Event) => {
    event.preventDefault()
    const created = addEntry({ ...form, amount: Number(form.amount) })
    if (!created.ok) {
      setError(created.error)
      return
    }
    setForm({ ...EMPTY, type: form.type })
    setError('')
  }

  return (
    <>
      <div class="d-head">
        <h3>{text.title}</h3>
        <p>{text.subtitle}</p>
      </div>

      <div class="d-kpis">
        <div class="d-kpi">
          <span class="d-label">{text.income}</span>
          <strong>{formatMoney(income)}</strong>
        </div>
        <div class="d-kpi">
          <span class="d-label">{text.expenses}</span>
          <strong>{formatMoney(expense)}</strong>
        </div>
        <div class="d-kpi">
          <span class="d-label">{text.result}</span>
          <strong style={{ color: result >= 0 ? 'var(--ok)' : 'var(--bad)' }}>{formatMoney(result)}</strong>
        </div>
        <div class="d-kpi">
          <span class="d-label">{text.margin}</span>
          <strong>{margin} %</strong>
        </div>
      </div>

      <form class="d-form" onSubmit={submit} aria-label={text.newEntry}>
        <div class="d-field">
          <span>{text.type}</span>
          <div class="d-segment" role="group" aria-label={text.typeLabel}>
            <button type="button" aria-pressed={form.type === 'expense'} onClick={() => setForm({ ...form, type: 'expense' })}>
              {text.expense}
            </button>
            <button type="button" aria-pressed={form.type === 'income'} onClick={() => setForm({ ...form, type: 'income' })}>
              {text.incomeOne}
            </button>
          </div>
        </div>
        <label class="d-field wide">
          <span>{text.concept}</span>
          <input class="d-input" placeholder={text.conceptPlaceholder} value={form.concept} onInput={(e) => setForm({ ...form, concept: inputValue(e) })} />
        </label>
        <label class="d-field">
          <span>{t().common.category}</span>
          <input class="d-input" list="d-ledger-categories" placeholder={text.general} value={form.category} onInput={(e) => setForm({ ...form, category: inputValue(e) })} />
          <datalist id="d-ledger-categories">
            {categories.map(([name]) => (
              <option key={name} value={name} />
            ))}
          </datalist>
        </label>
        <label class="d-field">
          <span>{text.amount}</span>
          <input class="d-input" type="number" min="1" inputMode="numeric" value={form.amount} onInput={(e) => setForm({ ...form, amount: inputValue(e) })} />
        </label>
        <button type="submit" class="d-btn primary">
          {text.register}
        </button>
        {error && (
          <p class="d-error" role="alert">
            {error}
          </p>
        )}
      </form>

      <div class="d-cols">
        <div>
          <div class="d-toolbar">
            <div class="d-segment" role="group" aria-label={text.filter}>
              {FILTERS.map((item) => (
                <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>
                  {text.filters[item]}
                </button>
              ))}
            </div>
          </div>
          <div class="d-table-wrap" data-lenis-prevent>
            <table class="d-table">
              <thead>
                <tr>
                  <th class="d-hide-sm">{t().invoices.date}</th>
                  <th>{text.concept}</th>
                  <th class="d-num">{text.amount}</th>
                  <th>
                    <span class="sr-only">{t().common.actions}</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {visible.slice(0, 30).map((entry) => (
                  <tr key={entry.id}>
                    <td class="d-hide-sm d-money">{formatDate(entry.date)}</td>
                    <td>
                      {entry.concept}
                      <span class="d-sub">
                        {entry.category}
                        {entry.ref && ` · ${t().common.automatic}`}
                      </span>
                    </td>
                    <td class="d-num" style={{ color: entry.type === 'income' ? 'var(--ok)' : 'var(--ink)' }}>
                      {entry.type === 'income' ? '+' : '−'}
                      {formatMoney(entry.amount)}
                    </td>
                    <td class="d-num">
                      {!entry.ref && (
                        <button type="button" class="d-btn quiet" onClick={() => removeEntry(entry.id)}>
                          {t().common.delete}<span class="sr-only"> {entry.concept}</span>
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div class="d-block">
          <span class="d-label">{text.byCategory}</span>
          <ul class="d-list">
            {categories.map(([name, amount]) => (
              <li key={name} style={{ display: 'block' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.375rem' }}>
                  <span>{name}</span>
                  <span class="d-money">{formatMoney(amount)}</span>
                </div>
                <div class="d-meter expense">
                  <span style={{ width: `${(amount / categoryMax) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}
