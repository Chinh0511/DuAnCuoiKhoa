import type { TextareaHTMLAttributes } from 'react'
import FieldShell from '../../FieldShell'
import { getFieldAria, getFieldClass } from '../../fieldProps'

interface TextAreaFieldProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string
  name: string
  error?: string
}

const TextAreaField = ({ label, name, error, className = '', ...textareaProps }: TextAreaFieldProps) => (
  <FieldShell label={label} name={name} error={error} className={className}>
    <textarea rows={3} {...getFieldAria(name, error)} className={getFieldClass(error)} {...textareaProps} />
  </FieldShell>
)

export default TextAreaField
