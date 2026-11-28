import { DEMO } from '@/constants'
import { BRAND } from '@/data/site'
import { LOCALE_META } from '@/i18n/locales'
import { formatDate, formatMoney } from './format'
import { demoLang, fill, t } from './text/runtime'
import type { Invoice } from './types'

/** Invoice output: a WhatsApp message and a printable page, in the page language. */

const escapeHtml = (text: string): string => text.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`)

export const storeName = (): string => t().seed.storeName
export const taxLabel = (): string => fill(t().common.tax, { rate: DEMO.taxRate * 100 })

export function invoiceWhatsapp(invoice: Invoice): string {
  const text = t()
  const lines = invoice.lines.map((line) => `• ${line.name} ×${line.qty}: ${formatMoney(line.qty * line.price)}`)
  const message = [
    `*${storeName()}* — ${text.invoices.saleInvoice} ${invoice.number}`,
    `${text.common.customer}: ${invoice.customerName}`,
    `${text.invoices.date}: ${formatDate(invoice.date)}`,
    '',
    ...lines,
    '',
    `${text.common.subtotal}: ${formatMoney(invoice.subtotal)}`,
    `${taxLabel()}: ${formatMoney(invoice.tax)}`,
    `*${text.common.total}: ${formatMoney(invoice.total)}*`,
    '',
    fill(text.invoices.generated, { brand: BRAND.name }),
  ]
  // No number: WhatsApp lets the user pick the customer's chat.
  return `https://wa.me/?text=${encodeURIComponent(message.join('\n'))}`
}

/** Opens a printable invoice in a new tab; the browser's print dialog saves it as PDF. */
export function printInvoice(invoice: Invoice): void {
  const text = t()
  const money = (value: number) => escapeHtml(formatMoney(value))
  const rows = invoice.lines
    .map(
      (line) =>
        `<tr><td>${escapeHtml(line.name)}</td><td class="n">${line.qty}</td><td class="n">${money(line.price)}</td><td class="n">${money(line.qty * line.price)}</td></tr>`,
    )
    .join('')

  const html = `<!doctype html><html lang="${LOCALE_META[demoLang()].html}"><head><meta charset="utf-8"><title>${escapeHtml(invoice.number)}</title>
<style>
body{font:14px/1.5 system-ui,sans-serif;color:#0a1a33;max-width:720px;margin:40px auto;padding:0 24px}
h1{font-weight:300;font-size:32px;margin:0}header{display:flex;justify-content:space-between;margin-bottom:32px}
small{color:#52627a;font-family:ui-monospace,monospace;text-transform:uppercase;letter-spacing:.08em;font-size:11px}
table{width:100%;border-collapse:collapse;margin:24px 0}th,td{padding:10px 6px;border-bottom:1px solid #e3e8f0;text-align:left}
th{font-weight:400;color:#52627a;font-size:12px}.n{text-align:right;font-variant-numeric:tabular-nums}
.t{margin-left:auto;width:260px}.t div{display:flex;justify-content:space-between;padding:4px 0}.t .g{font-size:20px;border-top:1px solid #0a1a33;margin-top:8px;padding-top:8px}
footer{margin-top:48px;color:#52627a;font-size:12px}
</style></head><body>
<header><div><small>${escapeHtml(text.invoices.saleInvoice)}</small><h1>${escapeHtml(invoice.number)}</h1></div>
<div style="text-align:right"><strong>${escapeHtml(storeName())}</strong><br>${escapeHtml(formatDate(invoice.date))}</div></header>
<small>${escapeHtml(text.common.customer)}</small><div>${escapeHtml(invoice.customerName)}</div>
<table><thead><tr><th>${escapeHtml(text.common.product)}</th><th class="n">${escapeHtml(text.invoices.qty)}</th><th class="n">${escapeHtml(text.invoices.price)}</th><th class="n">${escapeHtml(text.common.total)}</th></tr></thead><tbody>${rows}</tbody></table>
<div class="t"><div><span>${escapeHtml(text.common.subtotal)}</span><span>${money(invoice.subtotal)}</span></div>
<div><span>${escapeHtml(taxLabel())}</span><span>${money(invoice.tax)}</span></div>
<div class="g"><span>${escapeHtml(text.common.total)}</span><span>${money(invoice.total)}</span></div></div>
<footer>${escapeHtml(fill(text.invoices.footer, { brand: BRAND.name }))}</footer>
<script>window.addEventListener('load',()=>setTimeout(()=>print(),150))</script>
</body></html>`

  const url = URL.createObjectURL(new Blob([html], { type: 'text/html' }))
  window.open(url, '_blank', 'noopener')
  setTimeout(() => URL.revokeObjectURL(url), 60_000)
}
