import type { SelectHTMLAttributes } from 'react'
import FieldShell from '../../FieldShell'
import { getFieldAria, getFieldClass } from '../../fieldProps'

interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string
  name: string
  error?: string
}

const SelectField = ({ label, name, error, className = '', children, ...selectProps }: SelectFieldProps) => (
  <FieldShell label={label} name={name} error={error} className={className}>
    <select {...getFieldAria(name, error)} className={getFieldClass(error)} {...selectProps}>{children}</select>
  </FieldShell>
)

export default SelectField
