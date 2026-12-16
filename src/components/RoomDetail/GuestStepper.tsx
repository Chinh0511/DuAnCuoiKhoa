import { MinusIcon, PlusIcon } from '../Icons'

interface GuestStepperProps {
  value: number
  max: number
  onChange: (value: number) => void
}

const stepClass =
  'flex h-10 w-10 items-center justify-center rounded-full border border-muted text-muted transition hover:border-ink hover:text-ink disabled:cursor-not-allowed disabled:border-line disabled:text-line'

const GuestStepper = ({ value, max, onChange }: GuestStepperProps) => (
  <div className="flex items-center justify-between gap-3 px-3 py-2">
    <div>
      <p className="text-[10px] font-bold uppercase">Khách</p>
      <p className="text-sm" aria-live="polite">{value} khách</p>
      <p className="text-xs text-muted">Tối đa {max} khách</p>
    </div>
    <div className="flex items-center gap-3">
      <button type="button" className={stepClass} aria-label="Giảm số khách" disabled={value <= 1} onClick={() => onChange(value - 1)}>
        <MinusIcon width={14} height={14} />
      </button>
      <span className="w-5 text-center" aria-hidden="true">{value}</span>
      <button type="button" className={stepClass} aria-label="Tăng số khách" disabled={value >= max} onClick={() => onChange(value + 1)}>
        <PlusIcon width={14} height={14} />
      </button>
    </div>
  </div>
)

export default GuestStepper
