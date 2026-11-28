import { useState } from 'preact/hooks'
import type { Invoice } from '../types'
import { InvoiceDialog } from './InvoiceDialog'
import { Invoices } from './pos/Invoices'
import { Sell } from './pos/Sell'
import { Stock } from './pos/Stock'

/** Point of sale module: sell, manage stock and browse invoices. */

type View = 'sell' | 'stock' | 'invoices'

const VIEWS: { id: View; label: string }[] = [
  { id: 'sell', label: 'Vender' },
  { id: 'stock', label: 'Inventario' },
  { id: 'invoices', label: 'Facturas' },
]

export function Pos() {
  const [view, setView] = useState<View>('sell')
  const [open, setOpen] = useState<Invoice | null>(null)

  return (
    <>
      <div class="d-head">
        <h3>Punto de venta e inventario</h3>
        <div class="d-segment" role="group" aria-label="Sección">
          {VIEWS.map((item) => (
            <button key={item.id} type="button" aria-pressed={view === item.id} onClick={() => setView(item.id)}>
              {item.label}
            </button>
          ))}
        </div>
      </div>
      {view === 'sell' && <Sell onInvoice={setOpen} />}
      {view === 'stock' && <Stock />}
      {view === 'invoices' && <Invoices onOpen={setOpen} />}
      <InvoiceDialog invoice={open} onClose={() => setOpen(null)} />
    </>
  )
}
