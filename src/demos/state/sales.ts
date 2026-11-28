import type { CartLine, Channel, Invoice, Product, Result } from '../types'
import { invoiceNumber, invoiceTotals } from '../seed'
import { findCustomerByName, log, nextId, state, update } from './core'
import { createReorder } from './rules'

/** Sales from the POS and the online shop, with their automations. */

export function sell(customerName: string, cart: CartLine[], channel: Channel): Result<Invoice> {
  const name = customerName.trim()
  if (!name) return { ok: false, error: 'Indica el nombre del cliente.' }
  if (cart.length === 0) return { ok: false, error: 'Añade al menos un producto.' }

  const current = state.value
  for (const line of cart) {
    const product = current.products.find((item) => item.id === line.productId)
    if (!product) return { ok: false, error: 'Un producto ya no existe.' }
    if (line.qty <= 0) return { ok: false, error: `Cantidad no válida para ${product.name}.` }
    if (line.qty > product.stock) return { ok: false, error: `Solo quedan ${product.stock} de ${product.name}.` }
  }

  let invoice: Invoice | undefined
  update((draft) => {
    const lines = cart.map((line) => {
      const product = draft.products.find((item) => item.id === line.productId) as Product
      product.stock -= line.qty
      return { productId: product.id, name: product.name, qty: line.qty, price: product.price }
    })

    let customer = findCustomerByName(draft, name)
    if (draft.rules.crm) {
      if (!customer) {
        customer = {
          id: nextId(draft, 'c'),
          name,
          company: '',
          phone: '',
          stage: 'customer',
          createdAt: new Date().toISOString(),
          notes: [],
        }
        draft.customers = [customer, ...draft.customers]
        log(draft, 'crm', `Nueva ficha de cliente: ${name}.`)
      } else if (customer.stage !== 'customer') {
        customer.stage = 'customer'
        log(draft, 'crm', `${customer.name} pasa a «Cliente» tras su compra.`)
      }
    }

    const number = invoiceNumber(draft.invoices.length + 1)
    invoice = {
      id: nextId(draft, 'i'),
      number,
      date: new Date().toISOString(),
      customerId: customer?.id ?? '',
      customerName: customer?.name ?? name,
      lines,
      channel,
      ...invoiceTotals(lines),
    }
    draft.invoices = [invoice, ...draft.invoices]
    log(draft, 'system', `${number} emitida (${channel === 'web' ? 'tienda online' : 'punto de venta'}).`)

    if (draft.rules.ledger) {
      draft.ledger = [
        {
          id: nextId(draft, 'l'),
          date: invoice.date,
          concept: `Venta ${number}`,
          category: channel === 'web' ? 'Ventas online' : 'Ventas tienda',
          amount: invoice.total,
          type: 'income',
          ref: number,
        },
        ...draft.ledger,
      ]
      log(draft, 'ledger', `Ingreso de ${number} registrado en contabilidad.`)
    }

    if (draft.rules.reorder) {
      for (const line of lines) {
        const product = draft.products.find((item) => item.id === line.productId)
        if (product && product.stock <= product.min) createReorder(draft, product)
      }
    }
  })

  return invoice ? { ok: true, value: invoice } : { ok: false, error: 'No se pudo crear la factura.' }
}
