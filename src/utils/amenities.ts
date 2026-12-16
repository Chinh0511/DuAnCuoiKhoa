export type AmenityKey = 'mayGiat' | 'banLa' | 'tivi' | 'dieuHoa' | 'wifi' | 'bep' | 'doXe' | 'hoBoi' | 'banUi'

export const AMENITIES: { key: AmenityKey; label: string }[] = [
  { key: 'mayGiat', label: 'Máy giặt' },
  { key: 'banLa', label: 'Bàn là' },
  { key: 'tivi', label: 'TV' },
  { key: 'dieuHoa', label: 'Điều hòa nhiệt độ' },
  { key: 'wifi', label: 'Wifi' },
  { key: 'bep', label: 'Bếp' },
  { key: 'doXe', label: 'Bãi đỗ xe' },
  { key: 'hoBoi', label: 'Hồ bơi' },
  { key: 'banUi', label: 'Bàn ủi' },
]
