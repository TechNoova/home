import { formatDate, formatMoney } from '../../format'
import { state } from '../../store'
import type { Invoice } from '../../types'
import { t } from '../../text/runtime'

/** Every invoice issued, from the POS or the online shop. */
export function Invoices({ onOpen }: { onOpen: (invoice: Invoice) => void }) {
  const { invoices } = state.value
  const text = t()
  return (
    <div class="d-table-wrap" data-lenis-prevent>
      <table class="d-table">
        <thead>
          <tr>
            <th>{text.invoices.number}</th>
            <th>{text.common.customer}</th>
            <th class="d-hide-sm">{text.invoices.date}</th>
            <th class="d-hide-sm">{text.invoices.channel}</th>
            <th class="d-num">{text.common.total}</th>
            <th>
              <span class="sr-only">{text.common.actions}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {invoices.map((invoice) => (
            <tr key={invoice.id}>
              <td class="d-money">{invoice.number}</td>
              <td>{invoice.customerName}</td>
              <td class="d-hide-sm">{formatDate(invoice.date)}</td>
              <td class="d-hide-sm">
                <span class={`d-badge ${invoice.channel === 'web' ? 'info' : ''}`}>
                  {invoice.channel === 'web' ? text.invoices.online : text.invoices.store}
                </span>
              </td>
              <td class="d-num">{formatMoney(invoice.total)}</td>
              <td class="d-num">
                <button type="button" class="d-btn small" onClick={() => onOpen(invoice)}>
                  {text.common.view}<span class="sr-only"> {invoice.number}</span>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
