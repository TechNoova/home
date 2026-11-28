import { formatDate, formatMoney, formatTime } from '../format'
import { RULE_LABELS, lowStock, receiveOrder, requestReorder, state, toggleRule } from '../store'
import type { RuleId } from '../types'

const RULES = Object.keys(RULE_LABELS) as RuleId[]

export function Automation() {
  const { rules, orders, activity } = state.value
  const pending = lowStock.value.filter(
    (product) => !orders.some((order) => order.productId === product.id && order.status === 'open'),
  )

  return (
    <>
      <div class="d-head">
        <h3>Automatizaciones</h3>
        <p>Apaga una regla y haz una venta: verás la diferencia.</p>
      </div>

      <div class="d-cols">
        <div>
          <div class="d-block">
            <span class="d-label">Reglas</span>
            <div style={{ borderTop: '1px solid var(--line)' }}>
              {RULES.map((id) => {
                const rule = RULE_LABELS[id]
                return (
                  <div key={id} class="d-rule">
                    <div>
                      <strong style={{ fontWeight: 500 }}>{rule.title}</strong>
                      <span class="d-sub">
                        {rule.trigger}, {rule.action}.
                      </span>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      class="d-switch"
                      aria-checked={rules[id]}
                      aria-label={rule.title}
                      onClick={() => toggleRule(id)}
                    />
                  </div>
                )
              })}
            </div>
          </div>

          <div class="d-block">
            <span class="d-label">Órdenes de compra</span>
            {orders.length === 0 && pending.length === 0 ? (
              <p class="d-empty">No hay órdenes. Vende hasta bajar un producto de su mínimo.</p>
            ) : (
              <ul class="d-list">
                {pending.map((product) => (
                  <li key={product.id}>
                    <span>
                      {product.name}
                      <span class="d-sub">
                        Stock {product.stock}, mínimo {product.min}. Sin orden.
                      </span>
                    </span>
                    <button type="button" class="d-btn small" onClick={() => requestReorder(product.id)}>
                      Generar orden
                    </button>
                  </li>
                ))}
                {orders.map((order) => (
                  <li key={order.id}>
                    <span>
                      {order.number} · {order.qty} × {order.productName}
                      <span class="d-sub">
                        {formatDate(order.createdAt)} · {formatMoney(order.cost)}
                      </span>
                    </span>
                    {order.status === 'open' ? (
                      <button type="button" class="d-btn small primary" onClick={() => receiveOrder(order.id)}>
                        Recibir
                      </button>
                    ) : (
                      <span class="d-badge ok">Recibida</span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div class="d-block">
          <span class="d-label">Registro de actividad</span>
          <ul class="d-log" aria-live="polite">
            {activity.map((item) => (
              <li key={item.id}>
                <time dateTime={item.at}>{formatTime(item.at)}</time>
                <span>
                  {item.source !== 'system' && <span class="d-badge info" style={{ marginRight: '0.375rem' }}>auto</span>}
                  {item.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}
