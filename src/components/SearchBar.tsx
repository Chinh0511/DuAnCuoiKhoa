import { useState, type FormEvent } from 'react'
import { useMatch, useNavigate, useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import { useLocations } from '../hooks/useLocations'
import type { Location } from '../types/models'
import { todayInput } from '../utils/date'
import { formatLocation } from '../utils/format'
import { getDateError, MAX_GUESTS, parseSearchQuery, toSearchString, type SearchQuery } from '../utils/searchQuery'
import CompactSummary from './Home/CompactSummary'
import LocationPicker from './Home/LocationPicker'
import { DateField, fieldClass, SearchField } from './Home/SearchFields'
import { SearchIcon } from './Icons'

interface SearchBarProps {
  variant?: 'hero' | 'compact'
}

const parseGuests = (value: string) => (value ? Math.min(MAX_GUESTS, Math.max(1, Math.round(Number(value)))) : null)

const SearchBar = ({ variant = 'hero' }: SearchBarProps) => {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const currentLocationId = useMatch('/rooms/:locationId')?.params.locationId
  const { data: locations, error } = useLocations()
  const [typed, setTyped] = useState<string | null>(null)
  const [picked, setPicked] = useState<Location | null>(null)
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('')
  const isCompact = variant === 'compact'

  // Until the user edits the field, the compact bar mirrors the location of the current page.
  const current = isCompact ? locations.find((item) => String(item.id) === currentLocationId) : undefined
  const text = typed ?? (current ? formatLocation(current) : '')
  const selected = picked ?? (typed === null ? current : undefined)
  const urlQuery = parseSearchQuery(params)

  const handleSelect = (location: Location) => {
    setPicked(location)
    setTyped(formatLocation(location))
  }

  const handleTextChange = (value: string) => {
    setTyped(value)
    setPicked(null)
  }

  const handleCheckIn = (value: string) => {
    setCheckIn(value)
    if (checkOut && checkOut < value) setCheckOut('')
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const query: SearchQuery = isCompact ? urlQuery : { checkIn, checkOut, guests: parseGuests(guests) }
    const dateError = isCompact ? '' : getDateError(checkIn, checkOut)
    if (!selected) {
      toast.error('Vui lòng chọn địa điểm')
      return
    }
    if (dateError) {
      toast.error(dateError)
      return
    }
    navigate(`/rooms/${selected.id}${toSearchString(query)}`)
    setTyped(null)
    setPicked(null)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={
        isCompact
          ? 'flex w-full max-w-md items-center rounded-full border border-line bg-white py-1.5 pl-2 pr-1.5 text-ink shadow-sm lg:max-w-2xl'
          : 'mx-auto flex w-full max-w-xl flex-col gap-1 rounded-2xl bg-white p-3 text-ink shadow-xl lg:max-w-none lg:flex-row lg:items-center lg:rounded-full lg:py-2 lg:pl-2 lg:pr-3'
      }
    >
      <LocationPicker
        locations={locations}
        error={error}
        text={text}
        isCompact={isCompact}
        onTextChange={handleTextChange}
        onSelect={handleSelect}
      />
      {isCompact ? (
        <CompactSummary {...urlQuery} />
      ) : (
        <>
          <DateField label="Nhận phòng" value={checkIn} min={todayInput()} onChange={handleCheckIn} />
          <DateField label="Trả phòng" value={checkOut} min={checkIn || todayInput()} onChange={setCheckOut} />
          <SearchField label="Khách">
            <input
              type="number"
              className={`${fieldClass} w-full lg:w-24`}
              min={1}
              max={MAX_GUESTS}
              placeholder="Thêm khách"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
            />
          </SearchField>
        </>
      )}
      <button
        type="submit"
        aria-label="Tìm kiếm"
        className={`flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-4 text-white transition hover:bg-primary-dark active:scale-95 ${isCompact ? 'md:w-12 md:px-0' : 'lg:w-12 lg:px-0'}`}
      >
        <SearchIcon />
        {!isCompact && <span className="font-semibold lg:hidden">Tìm kiếm</span>}
      </button>
    </form>
  )
}

export default SearchBar
