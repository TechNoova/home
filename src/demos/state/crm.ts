import type { Customer, Result, Stage } from '../types'
import { findCustomerByName, log, nextId, state, update } from './core'
import { fill, t } from '../text/runtime'

/** Contacts, pipeline stages and follow-up notes. */

export interface CustomerInput {
  name: string
  company: string
  phone: string
  stage: Stage
}

export function addCustomer(input: CustomerInput): Result<Customer> {
  const name = input.name.trim()
  if (!name) return { ok: false, error: t().errors.contactName }
  if (findCustomerByName(state.value, name)) return { ok: false, error: fill(t().errors.contactExists, { name }) }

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
    log(draft, 'system', fill(t().log.contactAdded, { name }))
  })
  return customer ? { ok: true, value: customer } : { ok: false, error: t().errors.contactFailed }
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
