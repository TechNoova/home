import { useState } from 'preact/hooks'
import type { Invoice } from '../types'
import { InvoiceDialog } from './InvoiceDialog'
import { Invoices } from './pos/Invoices'
import { Sell } from './pos/Sell'
import { Stock } from './pos/Stock'
import { t } from '../text/runtime'

/** Point of sale module: sell, manage stock and browse invoices. */

type View = 'sell' | 'stock' | 'invoices'

const VIEWS: View[] = ['sell', 'stock', 'invoices']

export function Pos() {
  const [view, setView] = useState<View>('sell')
  const [open, setOpen] = useState<Invoice | null>(null)
  const text = t().pos

  return (
    <>
      <div class="d-head">
        <h3>{text.title}</h3>
        <div class="d-segment" role="group" aria-label={text.section}>
          {VIEWS.map((item) => (
            <button key={item} type="button" aria-pressed={view === item} onClick={() => setView(item)}>
              {text.views[item]}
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
