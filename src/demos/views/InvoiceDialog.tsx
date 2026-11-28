import { useEffect, useRef } from 'preact/hooks'
import { formatDate, formatMoney } from '../format'
import { invoiceWhatsapp, printInvoice, storeName, taxLabel } from '../invoice'
import type { Invoice } from '../types'
import { t } from '../text/runtime'

interface Props {
  invoice: Invoice | null
  onClose: () => void
}

export function InvoiceDialog({ invoice, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const text = t()

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (invoice && !dialog.open) dialog.showModal()
    if (!invoice && dialog.open) dialog.close()
  }, [invoice])

  return (
    <dialog
      ref={ref}
      class="d-dialog"
      aria-labelledby="invoice-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === ref.current) onClose()
      }}
    >
      {invoice && (
        <>
          <div class="d-invoice">
            <header>
              <div>
                <span class="d-label">{text.invoices.saleInvoice}</span>
                <h4 id="invoice-title">{invoice.number}</h4>
              </div>
              <div style={{ textAlign: 'right' }}>
                <strong>{storeName()}</strong>
                <br />
                <span class="d-label">{formatDate(invoice.date)}</span>
              </div>
            </header>
            <span class="d-label">{text.common.customer}</span>
            <p>{invoice.customerName}</p>
            <div class="d-table-wrap" data-lenis-prevent style={{ marginTop: '1rem' }}>
              <table class="d-table">
                <thead>
                  <tr>
                    <th>{text.common.product}</th>
                    <th class="d-num">{text.invoices.qty}</th>
                    <th class="d-num">{text.common.total}</th>
                  </tr>
                </thead>
                <tbody>
                  {invoice.lines.map((line) => (
                    <tr key={line.productId}>
                      <td>{line.name}</td>
                      <td class="d-num">{line.qty}</td>
                      <td class="d-num">{formatMoney(line.qty * line.price)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div class="d-totals" style={{ marginTop: '1rem', marginLeft: 'auto', maxWidth: '16rem' }}>
              <span class="d-sub">{text.common.subtotal}</span>
              <span class="d-num">{formatMoney(invoice.subtotal)}</span>
              <span class="d-sub">{taxLabel()}</span>
              <span class="d-num">{formatMoney(invoice.tax)}</span>
              <span class="grand">{text.common.total}</span>
              <span class="grand d-num">{formatMoney(invoice.total)}</span>
            </div>
          </div>
          <div class="d-dialog-actions">
            <button type="button" class="d-btn" onClick={onClose}>
              {text.common.close}
            </button>
            <button type="button" class="d-btn" onClick={() => printInvoice(invoice)}>
              {text.invoices.print}
            </button>
            <a class="d-btn primary" href={invoiceWhatsapp(invoice)} target="_blank" rel="noopener">
              {text.invoices.whatsapp}
            </a>
          </div>
        </>
      )}
    </dialog>
  )
}
