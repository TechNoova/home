import { fill, t } from '../text/runtime'

/** − n + control for quantities. */
interface Props {
  name: string
  value: number
  onChange: (next: number) => void
}

export function Stepper({ name, value, onChange }: Props) {
  const text = t().common
  return (
    <span class="d-step">
      <button type="button" aria-label={fill(text.decrease, { name })} onClick={() => onChange(value - 1)}>
        −
      </button>
      <output>{value}</output>
      <button type="button" aria-label={fill(text.increase, { name })} onClick={() => onChange(value + 1)}>
        +
      </button>
    </span>
  )
}
