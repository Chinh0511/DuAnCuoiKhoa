import { MinusIcon, PlusIcon } from '../Icons'
import { AMENITIES, type AmenityKey } from '../../utils/amenities'

const MAX_COUNT = 10
const stepClass = 'flex h-9 w-9 items-center justify-center rounded-full border border-line transition hover:border-ink disabled:opacity-40 disabled:hover:border-line'

interface StepperProps {
  label: string
  value: number
  onChange: (value: number) => void
}

const Stepper = ({ label, value, onChange }: StepperProps) => (
  <div className="flex items-center justify-between py-2">
    <span>{label}</span>
    <div className="flex items-center gap-3">
      <button type="button" aria-label={`Giảm ${label}`} disabled={value <= 0} className={stepClass} onClick={() => onChange(value - 1)}>
        <MinusIcon />
      </button>
      <span className="w-12 text-center text-sm" aria-live="polite">{value === 0 ? 'Bất kỳ' : `${value}+`}</span>
      <button type="button" aria-label={`Tăng ${label}`} disabled={value >= MAX_COUNT} className={stepClass} onClick={() => onChange(value + 1)}>
        <PlusIcon />
      </button>
    </div>
  </div>
)

interface RoomsPanelProps {
  bedrooms: number
  beds: number
  onChange: (patch: { bedrooms?: number; beds?: number }) => void
}

export const RoomsPanel = ({ bedrooms, beds, onChange }: RoomsPanelProps) => (
  <>
    <Stepper label="Phòng ngủ" value={bedrooms} onChange={(value) => onChange({ bedrooms: value })} />
    <Stepper label="Giường" value={beds} onChange={(value) => onChange({ beds: value })} />
  </>
)

interface AmenitiesPanelProps {
  selected: AmenityKey[]
  onToggle: (key: AmenityKey) => void
}

export const AmenitiesPanel = ({ selected, onToggle }: AmenitiesPanelProps) => (
  <>
    {AMENITIES.map(({ key, label }) => (
      <label key={key} className="flex cursor-pointer items-center gap-3 py-2 text-sm">
        <input type="checkbox" className="h-5 w-5 accent-ink" checked={selected.includes(key)} onChange={() => onToggle(key)} />
        {label}
      </label>
    ))}
  </>
)

export const PropertyTypePanel = () => (
  <label className="flex items-center gap-3 py-2 text-sm">
    <input type="checkbox" className="h-5 w-5 accent-ink" checked readOnly />
    Toàn bộ nhà
  </label>
)
