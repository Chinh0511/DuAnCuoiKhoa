import type { ReactNode } from 'react'

interface FieldShellProps {
  label: string
  name: string
  error?: string
  className?: string
  children: ReactNode
}

const FieldShell = ({ label, name, error, className = '', children }: FieldShellProps) => (
  <div className={className}>
    <label htmlFor={name} className="mb-1 block text-sm font-medium">{label}</label>
    {children}
    {error && <p id={`${name}-error`} className="mt-1 text-sm text-primary">{error}</p>}
  </div>
)

export default FieldShell
