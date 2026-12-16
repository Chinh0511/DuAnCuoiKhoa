import { useState, type InputHTMLAttributes } from 'react'
import FieldShell from '../FieldShell'
import { getFieldAria, getFieldClass } from '../fieldProps'
import { EyeIcon, EyeOffIcon } from '../Icons'

interface PasswordFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  name: string
  error?: string
}

const PasswordField = ({ label, name, error, className = '', ...inputProps }: PasswordFieldProps) => {
  const [isVisible, setIsVisible] = useState(false)

  return (
    <FieldShell label={label} name={name} error={error} className={className}>
      <div className="relative">
        <input
          {...getFieldAria(name, error)}
          type={isVisible ? 'text' : 'password'}
          className={`${getFieldClass(error)} pr-12`}
          {...inputProps}
        />
        <button
          type="button"
          aria-label={isVisible ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
          onClick={() => setIsVisible((prev) => !prev)}
          className="absolute top-1/2 right-1 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-muted transition hover:bg-soft hover:text-ink active:scale-95"
        >
          {isVisible ? <EyeOffIcon /> : <EyeIcon />}
        </button>
      </div>
    </FieldShell>
  )
}

export default PasswordField
