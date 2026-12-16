import type { Room } from '../../types/models'
import type { AmenityKey } from '../../utils/amenities'

export type PriceSort = 'none' | 'asc' | 'desc'

export interface RoomFilterValues {
  sort: PriceSort
  amenities: AmenityKey[]
  bedrooms: number
  beds: number
}

export interface RoomFilterState extends RoomFilterValues {
  guests: number
  busyIds: ReadonlySet<number>
}

export const DEFAULT_FILTERS: RoomFilterValues = { sort: 'none', amenities: [], bedrooms: 0, beds: 0 }

export const filterRooms = (rooms: Room[], { guests, sort, amenities, bedrooms, beds, busyIds }: RoomFilterState) => {
  const result = rooms.filter(
    (room) =>
      room.khach >= guests &&
      room.phongNgu >= bedrooms &&
      room.giuong >= beds &&
      !busyIds.has(room.id) &&
      amenities.every((key) => room[key]),
  )
  if (sort === 'none') return result
  return result.sort((a, b) => (sort === 'asc' ? a.giaTien - b.giaTien : b.giaTien - a.giaTien))
}
