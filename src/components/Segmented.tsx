/** A row of buttons where one is picked. */
export default function Segmented<T extends string>({ value, options, onChange, label, twoRows = false }: {
  value: T
  options: { value: T; label: string }[]
  onChange: (v: T) => void
  label: string
  /** Two buttons per line, for more options than a phone fits side by side. */
  twoRows?: boolean
}) {
  return (
    <div className={twoRows ? 'segmented two-rows' : 'segmented'} role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} aria-pressed={value === o.value} onClick={() => onChange(o.value)}>{o.label}</button>
      ))}
    </div>
  )
}
