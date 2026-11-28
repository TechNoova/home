import { dayKey, formatCompact, formatMoney, formatTime, formatWeekday, isSameDay } from '../format'
import { lowStock, openOrders, state } from '../store'

import { DEMO } from '@/constants'
import { fill, t } from '../text/runtime'

const DAYS = DEMO.chartDays
const CHART_W = DEMO.chartWidth
const CHART_H = DEMO.chartHeight
const LABEL_H = DEMO.chartLabelHeight

function lastDays(): Date[] {
  const today = new Date()
  return Array.from({ length: DAYS }, (_, index) => {
    const date = new Date(today)
    date.setDate(today.getDate() - (DAYS - 1 - index))
    return date
  })
}

export function Panel() {
  const { invoices, ledger, customers, activity } = state.value
  const days = lastDays()
  const totals = new Map<string, number>()
  for (const invoice of invoices) {
    const key = dayKey(new Date(invoice.date))
    totals.set(key, (totals.get(key) ?? 0) + invoice.total)
  }
  const series = days.map((date) => ({ date, total: totals.get(dayKey(date)) ?? 0 }))
  const max = Math.max(1, ...series.map((point) => point.total))
  const weekTotal = series.reduce((sum, point) => sum + point.total, 0)
  const today = invoices.filter((invoice) => isSameDay(invoice.date, new Date()))
  const todayTotal = today.reduce((sum, invoice) => sum + invoice.total, 0)
  const average = invoices.length ? invoices.reduce((sum, i) => sum + i.total, 0) / invoices.length : 0

  const income = ledger.filter((e) => e.type === 'income').reduce((sum, e) => sum + e.amount, 0)
  const expense = ledger.filter((e) => e.type === 'expense').reduce((sum, e) => sum + e.amount, 0)
  const flowMax = Math.max(income, expense, 1)

  const units = new Map<string, number>()
  for (const invoice of invoices) {
    for (const line of invoice.lines) units.set(line.name, (units.get(line.name) ?? 0) + line.qty)
  }
  const top = [...units.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4)
  const topMax = top[0]?.[1] ?? 1

  const text = t()
  const copy = text.panel
  const barW = CHART_W / DAYS
  const chartLabel = fill(copy.chartLabel, {
    days: DAYS,
    values: series.map((point) => `${formatWeekday(point.date)} ${formatMoney(point.total)}`).join(', '),
  })

  return (
    <>
      <div class="d-head">
        <h3>{copy.title}</h3>
        <p>{copy.subtitle}</p>
      </div>

      <div class="d-kpis">
        <div class="d-kpi">
          <span class="d-label">{copy.salesToday}</span>
          <strong>{formatMoney(todayTotal)}</strong>
        </div>
        <div class="d-kpi">
          <span class="d-label">{copy.lastDays}</span>
          <strong>{formatMoney(weekTotal)}</strong>
        </div>
        <div class="d-kpi">
          <span class="d-label">{copy.averageTicket}</span>
          <strong>{formatMoney(Math.round(average))}</strong>
        </div>
        <div class="d-kpi">
          <span class="d-label">{copy.lowStock}</span>
          <strong class={lowStock.value.length ? 'warn' : ''}>
            {lowStock.value.length}
            <span class="d-sub" style={{ display: 'inline', fontSize: '0.8125rem' }}>
              {' '}
              · {fill(copy.openOrders, { count: openOrders.value.length })}
            </span>
          </strong>
        </div>
        <div class="d-kpi">
          <span class="d-label">{copy.customers}</span>
          <strong>{customers.filter((customer) => customer.stage === 'customer').length}</strong>
        </div>
      </div>

      <div class="d-cols">
        <div>
          <div class="d-block">
            <span class="d-label">{copy.salesByDay}</span>
            <svg class="d-chart" viewBox={`0 0 ${CHART_W} ${CHART_H + LABEL_H}`} role="img" aria-label={chartLabel}>
              {series.map((point, index) => {
                const h = Math.max(2, (point.total / max) * (CHART_H - 20))
                const x = index * barW + barW * 0.18
                const w = barW * 0.64
                const isToday = index === DAYS - 1
                return (
                  <g key={point.date.toISOString()}>
                    <rect class={`d-bar${isToday ? ' is-now' : ''}`} x={x} y={CHART_H - h} width={w} height={h} rx={3} />
                    <text x={x + w / 2} y={CHART_H - h - 6} text-anchor="middle">
                      {point.total ? formatCompact(point.total) : ''}
                    </text>
                    <text x={x + w / 2} y={CHART_H + 14} text-anchor="middle">
                      {isToday ? text.common.today : formatWeekday(point.date)}
                    </text>
                  </g>
                )
              })}
            </svg>
          </div>

          <div class="d-block">
            <span class="d-label">{copy.flow}</span>
            <ul class="d-list">
              <li style={{ display: 'block' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.375rem' }}>
                  <span>{copy.income}</span>
                  <span class="d-money">{formatMoney(income)}</span>
                </div>
                <div class="d-meter">
                  <span style={{ width: `${(income / flowMax) * 100}%` }} />
                </div>
              </li>
              <li style={{ display: 'block' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.375rem' }}>
                  <span>{copy.expenses}</span>
                  <span class="d-money">{formatMoney(expense)}</span>
                </div>
                <div class="d-meter expense">
                  <span style={{ width: `${(expense / flowMax) * 100}%` }} />
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div>
          <div class="d-block">
            <span class="d-label">{copy.bestSellers}</span>
            <ul class="d-list">
              {top.map(([name, qty]) => (
                <li key={name} style={{ display: 'block' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.375rem' }}>
                    <span>{name}</span>
                    <span class="d-money">{qty}</span>
                  </div>
                  <div class="d-meter">
                    <span style={{ width: `${(qty / topMax) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div class="d-block">
            <span class="d-label">{copy.activity}</span>
            <ul class="d-log" data-lenis-prevent>
              {activity.slice(0, 5).map((item) => (
                <li key={item.id}>
                  <time dateTime={item.at}>{formatTime(item.at)}</time>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}
