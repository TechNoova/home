import type { Customer, Result, Stage } from '../types'
import { findCustomerByName, log, nextId, state, update } from './core'

/** Contacts, pipeline stages and follow-up notes. */

export interface CustomerInput {
  name: string
  company: string
  phone: string
  stage: Stage
}

export function addCustomer(input: CustomerInput): Result<Customer> {
  const name = input.name.trim()
  if (!name) return { ok: false, error: 'El contacto necesita un nombre.' }
  if (findCustomerByName(state.value, name)) return { ok: false, error: `${name} ya está en el CRM.` }

  let customer: Customer | undefined
  update((draft) => {
    customer = {
      id: nextId(draft, 'c'),
      name,
      company: input.company.trim(),
      phone: input.phone.trim(),
      stage: input.stage,
      createdAt: new Date().toISOString(),
      notes: [],
    }
    draft.customers = [customer, ...draft.customers]
    log(draft, 'system', `Contacto añadido al CRM: ${name}.`)
  })
  return customer ? { ok: true, value: customer } : { ok: false, error: 'No se pudo crear el contacto.' }
}

export function setStage(customerId: string, stage: Stage): void {
  update((draft) => {
    const customer = draft.customers.find((item) => item.id === customerId)
    if (customer) customer.stage = stage
  })
}

export function addNote(customerId: string, text: string): void {
  const clean = text.trim()
  if (!clean) return
  update((draft) => {
    const customer = draft.customers.find((item) => item.id === customerId)
    if (customer) customer.notes = [{ at: new Date().toISOString(), text: clean }, ...customer.notes]
  })
}
