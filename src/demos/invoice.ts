import { DEMO } from '@/constants'
import { BRAND } from '@/data/site'
import { formatDate, formatMoney } from './format'
import type { Invoice } from './types'

const STORE_NAME = DEMO.storeName

const escapeHtml = (text: string): string =>
  text.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`)

export function invoiceWhatsapp(invoice: Invoice): string {
  const lines = invoice.lines.map((line) => `• ${line.name} ×${line.qty}: ${formatMoney(line.qty * line.price)}`)
  const text = [
    `*${STORE_NAME}* — Factura ${invoice.number}`,
    `Cliente: ${invoice.customerName}`,
    `Fecha: ${formatDate(invoice.date)}`,
    '',
    ...lines,
    '',
    `Subtotal: ${formatMoney(invoice.subtotal)}`,
    `IVA ${DEMO.taxRate * 100} %: ${formatMoney(invoice.tax)}`,
    `*Total: ${formatMoney(invoice.total)}*`,
    '',
    `Generada con ${BRAND.name}.`,
  ]
  // No number: WhatsApp lets the user pick the customer's chat.
  return `https://wa.me/?text=${encodeURIComponent(text.join('\n'))}`
}

/** Opens a printable invoice in a new tab; the browser's print dialog saves it as PDF. */
export function printInvoice(invoice: Invoice): void {
  const rows = invoice.lines
    .map(
      (line) =>
        `<tr><td>${escapeHtml(line.name)}</td><td class="n">${line.qty}</td><td class="n">${formatMoney(
          line.price,
        )}</td><td class="n">${formatMoney(line.qty * line.price)}</td></tr>`,
    )
    .join('')

  const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>${invoice.number}</title>
<style>
body{font:14px/1.5 system-ui,sans-serif;color:#0a1a33;max-width:720px;margin:40px auto;padding:0 24px}
h1{font-weight:300;font-size:32px;margin:0}header{display:flex;justify-content:space-between;margin-bottom:32px}
small{color:#52627a;font-family:ui-monospace,monospace;text-transform:uppercase;letter-spacing:.08em;font-size:11px}
table{width:100%;border-collapse:collapse;margin:24px 0}th,td{padding:10px 6px;border-bottom:1px solid #e3e8f0;text-align:left}
th{font-weight:400;color:#52627a;font-size:12px}.n{text-align:right;font-variant-numeric:tabular-nums}
.t{margin-left:auto;width:260px}.t div{display:flex;justify-content:space-between;padding:4px 0}.t .g{font-size:20px;border-top:1px solid #0a1a33;margin-top:8px;padding-top:8px}
footer{margin-top:48px;color:#52627a;font-size:12px}
</style></head><body>
<header><div><small>Factura de venta</small><h1>${invoice.number}</h1></div>
<div style="text-align:right"><strong>${STORE_NAME}</strong><br>${formatDate(invoice.date)}</div></header>
<small>Cliente</small><div>${escapeHtml(invoice.customerName)}</div>
<table><thead><tr><th>Producto</th><th class="n">Cant.</th><th class="n">Precio</th><th class="n">Total</th></tr></thead><tbody>${rows}</tbody></table>
<div class="t"><div><span>Subtotal</span><span>${formatMoney(invoice.subtotal)}</span></div>
<div><span>IVA ${DEMO.taxRate * 100} %</span><span>${formatMoney(invoice.tax)}</span></div>
<div class="g"><span>Total</span><span>${formatMoney(invoice.total)}</span></div></div>
<footer>Documento de demostración generado con ${BRAND.name}. Sin validez fiscal.</footer>
<script>window.addEventListener('load',()=>setTimeout(()=>print(),150))</script>
</body></html>`

  const url = URL.createObjectURL(new Blob([html], { type: 'text/html' }))
  window.open(url, '_blank', 'noopener')
  setTimeout(() => URL.revokeObjectURL(url), 60_000)
}

export { STORE_NAME }
