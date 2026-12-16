import type { InputHTMLAttributes } from 'react'
import FieldShell from './FieldShell'
import { getFieldAria, getFieldClass } from './fieldProps'

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  name: string
  error?: string
}

const FormField = ({ label, name, error, className = '', ...inputProps }: FormFieldProps) => (
  <FieldShell label={label} name={name} error={error} className={className}>
    <input {...getFieldAria(name, error)} className={getFieldClass(error)} {...inputProps} />
  </FieldShell>
)

export default FormField
