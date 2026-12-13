import { forwardRef, useId, type InputHTMLAttributes } from 'react'

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  invalid?: boolean
  describedBy?: string
}

export const TextField = forwardRef<HTMLInputElement, Props>(function TextField(
  { label, invalid = false, describedBy, ...props },
  ref,
) {
  const id = useId()
  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      <input ref={ref} id={id} className="input" aria-invalid={invalid} aria-describedby={describedBy} {...props} />
    </div>
  )
})
