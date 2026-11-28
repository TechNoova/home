import type { EntryType, LedgerEntry, Result } from '../types'
import { nextId, update } from './core'
import { t } from '../text/runtime'

/** Manual income and expense entries. */

export interface EntryInput {
  concept: string
  category: string
  amount: number
  type: EntryType
}

export function addEntry(input: EntryInput): Result<LedgerEntry> {
  const concept = input.concept.trim()
  if (!concept) return { ok: false, error: t().errors.concept }
  if (!(input.amount > 0)) return { ok: false, error: t().errors.amount }

  let entry: LedgerEntry | undefined
  update((draft) => {
    entry = {
      id: nextId(draft, 'l'),
      date: new Date().toISOString(),
      concept,
      category: input.category.trim() || t().ledger.general,
      amount: Math.round(input.amount),
      type: input.type,
      ref: '',
    }
    draft.ledger = [entry, ...draft.ledger]
  })
  return entry ? { ok: true, value: entry } : { ok: false, error: t().errors.entryFailed }
}

export function removeEntry(entryId: string): void {
  update((draft) => {
    draft.ledger = draft.ledger.filter((entry) => entry.id !== entryId)
  })
}
