/** − n + control for quantities. */
interface Props {
  name: string
  value: number
  onChange: (next: number) => void
}

export function Stepper({ name, value, onChange }: Props) {
  return (
    <span class="d-step">
      <button type="button" aria-label={`Quitar uno de ${name}`} onClick={() => onChange(value - 1)}>
        −
      </button>
      <output>{value}</output>
      <button type="button" aria-label={`Añadir uno de ${name}`} onClick={() => onChange(value + 1)}>
        +
      </button>
    </span>
  )
}
