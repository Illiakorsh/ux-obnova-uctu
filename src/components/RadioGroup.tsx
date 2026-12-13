type Option<T> = { id: T; label: string; detail?: string }

type Props<T> = {
  legend: string
  name: string
  options: Option<T>[]
  value: T
  onChange: (value: T) => void
}

/** Natívne radio prvky: šípky na klávesnici fungujú bez ďalšieho kódu. */
export function RadioGroup<T extends string>({ legend, name, options, value, onChange }: Props<T>) {
  return (
    <fieldset className="radio-group">
      <legend className="strong">{legend}</legend>
      {options.map((option) => (
        <label className="card radio" key={option.id}>
          <input
            type="radio"
            name={name}
            value={option.id}
            checked={value === option.id}
            onChange={() => onChange(option.id)}
          />
          <span>
            <span className="strong">{option.label}</span>
            {option.detail && ` (${option.detail})`}
          </span>
        </label>
      ))}
    </fieldset>
  )
}
