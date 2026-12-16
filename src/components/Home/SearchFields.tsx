import type { ReactNode } from 'react'

export const fieldClass = 'bg-transparent text-sm outline-none placeholder:text-muted'

export const SearchField = ({ label, children }: { label: string; children: ReactNode }) => (
  <label className="flex flex-col border-t border-line px-4 py-2 lg:border-l lg:border-t-0 lg:px-6">
    <span className="text-xs font-semibold">{label}</span>
    {children}
  </label>
)

interface DateFieldProps {
  label: string
  value: string
  min: string
  onChange: (value: string) => void
}

// Native date input keeps the calendar; its dd/mm/yyyy text is masked by "Thêm ngày" while empty and unfocused.
export const DateField = ({ label, value, min, onChange }: DateFieldProps) => (
  <SearchField label={label}>
    <span className="group relative block">
      <input
        type="date"
        className={`${fieldClass} w-full ${value ? '' : 'text-transparent focus:text-ink'}`}
        min={min}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onClick={(event) => event.currentTarget.showPicker()}
      />
      {!value && (
        <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 right-7 flex items-center bg-white text-sm text-muted group-focus-within:hidden">
          Thêm ngày
        </span>
      )}
    </span>
  </SearchField>
)
