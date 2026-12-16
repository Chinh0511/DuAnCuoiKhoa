const options = [
  { label: 'Nam', value: true },
  { label: 'Nữ', value: false },
]

interface GenderFieldProps {
  value: boolean
  onChange: (gender: boolean) => void
}

const GenderField = ({ value, onChange }: GenderFieldProps) => (
  <fieldset>
    <legend className="mb-1 text-sm font-medium">Giới tính</legend>
    <div className="flex gap-6">
      {options.map((option) => (
        <label key={option.label} className="flex min-h-10 cursor-pointer items-center gap-2 text-base">
          <input
            type="radio"
            name="gender"
            checked={value === option.value}
            onChange={() => onChange(option.value)}
            className="h-4 w-4 cursor-pointer accent-primary"
          />
          {option.label}
        </label>
      ))}
    </div>
  </fieldset>
)

export default GenderField
