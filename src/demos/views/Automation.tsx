import { formatDate, formatMoney, formatTime } from '../format'
import { lowStock, receiveOrder, requestReorder, state, toggleRule } from '../store'
import type { RuleId } from '../types'
import { fill, t } from '../text/runtime'

const RULES: RuleId[] = ['ledger', 'crm', 'reorder']

export function Automation() {
  const { rules, orders, activity } = state.value
  const text = t()
  const pending = lowStock.value.filter(
    (product) => !orders.some((order) => order.productId === product.id && order.status === 'open'),
  )

  return (
    <>
      <div class="d-head">
        <h3>{text.automation.title}</h3>
        <p>{text.automation.subtitle}</p>
      </div>

      <div class="d-cols">
        <div>
          <div class="d-block">
            <span class="d-label">{text.automation.rules}</span>
            <div style={{ borderTop: '1px solid var(--line)' }}>
              {RULES.map((id) => {
                const rule = text.automation.rule[id]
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
            <span class="d-label">{text.automation.orders}</span>
            {orders.length === 0 && pending.length === 0 ? (
              <p class="d-empty">{text.automation.noOrders}</p>
            ) : (
              <ul class="d-list">
                {pending.map((product) => (
                  <li key={product.id}>
                    <span>
                      {product.name}
                      <span class="d-sub">
                        {fill(text.automation.belowMin, { stock: product.stock, min: product.min })}
                      </span>
                    </span>
                    <button type="button" class="d-btn small" onClick={() => requestReorder(product.id)}>
                      {text.automation.createOrder}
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
                        {text.automation.receive}
                      </button>
                    ) : (
                      <span class="d-badge ok">{text.automation.received}</span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div class="d-block">
          <span class="d-label">{text.automation.log}</span>
          <ul class="d-log" data-lenis-prevent aria-live="polite">
            {activity.map((item) => (
              <li key={item.id}>
                <time dateTime={item.at}>{formatTime(item.at)}</time>
                <span>
                  {item.source !== 'system' && <span class="d-badge info" style={{ marginRight: '0.375rem' }}>{text.common.auto}</span>}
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
