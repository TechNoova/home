import { DEMO } from '@/constants'
import { useEffect, useRef } from 'preact/hooks'
import { formatDate, formatMoney } from '../format'
import { STORE_NAME, invoiceWhatsapp, printInvoice } from '../invoice'
import type { Invoice } from '../types'

interface Props {
  invoice: Invoice | null
  onClose: () => void
}

export function InvoiceDialog({ invoice, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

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
                <span class="d-label">Factura de venta</span>
                <h4 id="invoice-title">{invoice.number}</h4>
              </div>
              <div style={{ textAlign: 'right' }}>
                <strong>{STORE_NAME}</strong>
                <br />
                <span class="d-label">{formatDate(invoice.date)}</span>
              </div>
            </header>
            <span class="d-label">Cliente</span>
            <p>{invoice.customerName}</p>
            <div class="d-table-wrap" style={{ marginTop: '1rem' }}>
              <table class="d-table">
                <thead>
                  <tr>
                    <th>Producto</th>
                    <th class="d-num">Cant.</th>
                    <th class="d-num">Total</th>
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
              <span class="d-sub">Subtotal</span>
              <span class="d-num">{formatMoney(invoice.subtotal)}</span>
              <span class="d-sub">IVA {DEMO.taxRate * 100} %</span>
              <span class="d-num">{formatMoney(invoice.tax)}</span>
              <span class="grand">Total</span>
              <span class="grand d-num">{formatMoney(invoice.total)}</span>
            </div>
          </div>
          <div class="d-dialog-actions">
            <button type="button" class="d-btn" onClick={onClose}>
              Cerrar
            </button>
            <button type="button" class="d-btn" onClick={() => printInvoice(invoice)}>
              Imprimir / PDF
            </button>
            <a class="d-btn primary" href={invoiceWhatsapp(invoice)} target="_blank" rel="noopener">
              Enviar por WhatsApp
            </a>
          </div>
        </>
      )}
    </dialog>
  )
}
