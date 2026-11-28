import { formatDate, formatMoney } from '../../format'
import { state } from '../../store'
import type { Invoice } from '../../types'

/** Every invoice issued, from the POS or the online shop. */
export function Invoices({ onOpen }: { onOpen: (invoice: Invoice) => void }) {
  const { invoices } = state.value
  return (
    <div class="d-table-wrap">
      <table class="d-table">
        <thead>
          <tr>
            <th>Número</th>
            <th>Cliente</th>
            <th class="d-hide-sm">Fecha</th>
            <th class="d-hide-sm">Canal</th>
            <th class="d-num">Total</th>
            <th>
              <span class="sr-only">Acciones</span>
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
                  {invoice.channel === 'web' ? 'Online' : 'Tienda'}
                </span>
              </td>
              <td class="d-num">{formatMoney(invoice.total)}</td>
              <td class="d-num">
                <button type="button" class="d-btn small" onClick={() => onOpen(invoice)}>
                  Ver<span class="sr-only"> {invoice.number}</span>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
