import type { InputHTMLAttributes } from 'react'

interface CheckboxFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  name: string
}

const CheckboxField = ({ label, name, ...inputProps }: CheckboxFieldProps) => (
  <label htmlFor={name} className="flex min-h-10 cursor-pointer items-center gap-2 text-sm">
    <input id={name} name={name} type="checkbox" className="h-4 w-4 accent-primary" {...inputProps} />
    {label}
  </label>
)

export default CheckboxField
