import { todayInput } from './date'

export const MAX_GUESTS = 16

export const DATE_ERRORS = {
  pastCheckIn: 'Ngày nhận phòng không được trước hôm nay',
  checkOutBeforeCheckIn: 'Ngày trả phòng phải sau ngày nhận phòng',
}

export interface SearchQuery {
  checkIn: string
  checkOut: string
  guests: number | null
}

const isValidDate = (value: string | null): value is string =>
  !!value && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(new Date(value).getTime())

export const parseSearchQuery = (params: URLSearchParams): SearchQuery => {
  const checkIn = params.get('checkIn')
  const checkOut = params.get('checkOut')
  const guests = Number(params.get('guests'))
  const validIn = isValidDate(checkIn) ? checkIn : ''
  return {
    checkIn: validIn,
    checkOut: isValidDate(checkOut) && checkOut >= validIn ? checkOut : '',
    guests: Number.isInteger(guests) && guests >= 1 && guests <= MAX_GUESTS ? guests : null,
  }
}

export const toSearchString = ({ checkIn, checkOut, guests }: SearchQuery) => {
  const params = new URLSearchParams()
  if (checkIn) params.set('checkIn', checkIn)
  if (checkOut) params.set('checkOut', checkOut)
  if (guests) params.set('guests', String(guests))
  const search = params.toString()
  return search && `?${search}`
}

export const getDateError = (checkIn: string, checkOut: string) => {
  if (checkIn && checkIn < todayInput()) return DATE_ERRORS.pastCheckIn
  if (checkOut && checkOut < (checkIn || todayInput())) return DATE_ERRORS.checkOutBeforeCheckIn
  return ''
}
