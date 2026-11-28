import type { EntryType, LedgerEntry, Result } from '../types'
import { nextId, update } from './core'

/** Manual income and expense entries. */

export interface EntryInput {
  concept: string
  category: string
  amount: number
  type: EntryType
}

export function addEntry(input: EntryInput): Result<LedgerEntry> {
  const concept = input.concept.trim()
  if (!concept) return { ok: false, error: 'Escribe un concepto.' }
  if (!(input.amount > 0)) return { ok: false, error: 'El importe debe ser mayor que cero.' }

  let entry: LedgerEntry | undefined
  update((draft) => {
    entry = {
      id: nextId(draft, 'l'),
      date: new Date().toISOString(),
      concept,
      category: input.category.trim() || 'General',
      amount: Math.round(input.amount),
      type: input.type,
      ref: '',
    }
    draft.ledger = [entry, ...draft.ledger]
  })
  return entry ? { ok: true, value: entry } : { ok: false, error: 'No se pudo registrar el movimiento.' }
}

export function removeEntry(entryId: string): void {
  update((draft) => {
    draft.ledger = draft.ledger.filter((entry) => entry.id !== entryId)
  })
}
