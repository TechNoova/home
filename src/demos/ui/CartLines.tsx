import { formatMoney } from '../format'
import type { InvoiceLine } from '../types'
import { Stepper } from './Stepper'

/** Lines of a ticket or cart, each with its quantity stepper. */
interface Props {
  lines: InvoiceLine[]
  empty: string
  onQty: (productId: string, qty: number) => void
}

export function CartLines({ lines, empty, onQty }: Props) {
  if (lines.length === 0) return <p class="d-sub">{empty}</p>
  return (
    <ul class="d-list">
      {lines.map((line) => (
        <li key={line.productId}>
          <span>
            {line.name}
            <span class="d-sub">{formatMoney(line.price * line.qty)}</span>
          </span>
          <Stepper name={line.name} value={line.qty} onChange={(qty) => onQty(line.productId, qty)} />
        </li>
      ))}
    </ul>
  )
}
