import { AmenitiesPanel, PropertyTypePanel, RoomsPanel } from './FilterPanels'
import { chipClass } from './chipClass'
import FilterPopover from './FilterPopover'
import type { AmenityKey } from '../../utils/amenities'
import type { PriceSort, RoomFilterValues } from './amenities'

interface RoomFiltersProps {
  values: RoomFilterValues
  isInstantBook: boolean
  onChange: (patch: Partial<RoomFilterValues>) => void
  onToggleInstantBook: () => void
}

const SORT_LABELS: Record<PriceSort, string> = { none: 'Giá', asc: 'Giá: thấp đến cao', desc: 'Giá: cao đến thấp' }
const SORT_STATES: Record<PriceSort, string> = { none: 'chưa sắp xếp', asc: 'tăng dần', desc: 'giảm dần' }
const NEXT_SORT: Record<PriceSort, PriceSort> = { none: 'asc', asc: 'desc', desc: 'none' }

const RoomFilters = ({ values, isInstantBook, onChange, onToggleInstantBook }: RoomFiltersProps) => {
  const { sort, amenities, bedrooms, beds } = values

  const toggleAmenity = (key: AmenityKey) =>
    onChange({ amenities: amenities.includes(key) ? amenities.filter((item) => item !== key) : [...amenities, key] })

  return (
    <div className="relative flex flex-wrap gap-2" role="group" aria-label="Bộ lọc">
      <FilterPopover label="Loại nơi ở" isActive={false}>
        <PropertyTypePanel />
      </FilterPopover>
      <button
        type="button"
        aria-label={`Sắp xếp theo giá, hiện ${SORT_STATES[sort]}`}
        className={chipClass(sort !== 'none')}
        onClick={() => onChange({ sort: NEXT_SORT[sort] })}
      >
        {SORT_LABELS[sort]}
      </button>
      <button type="button" aria-pressed={isInstantBook} className={chipClass(isInstantBook)} onClick={onToggleInstantBook}>
        Đặt ngay
      </button>
      <FilterPopover label="Phòng và phòng ngủ" isActive={bedrooms > 0 || beds > 0}>
        <RoomsPanel bedrooms={bedrooms} beds={beds} onChange={onChange} />
      </FilterPopover>
      <FilterPopover label="Bộ lọc khác" isActive={amenities.length > 0}>
        <AmenitiesPanel selected={amenities} onToggle={toggleAmenity} />
      </FilterPopover>
    </div>
  )
}

export default RoomFilters
