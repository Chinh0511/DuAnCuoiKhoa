import { useState } from 'react'
import type { Room } from '../../types/models'
import { AMENITIES, type AmenityKey } from '../../utils/amenities'
import {
  IronIcon,
  ParkingIcon,
  PoolIcon,
  SnowflakeIcon,
  TvIcon,
  UtensilsIcon,
  WashingMachineIcon,
  WifiIcon,
} from '../Icons'

const ICONS: Record<AmenityKey, typeof WifiIcon> = {
  mayGiat: WashingMachineIcon,
  banLa: IronIcon,
  tivi: TvIcon,
  dieuHoa: SnowflakeIcon,
  wifi: WifiIcon,
  bep: UtensilsIcon,
  doXe: ParkingIcon,
  hoBoi: PoolIcon,
  banUi: IronIcon,
}

const RoomAmenities = ({ room }: { room: Room }) => {
  const [showAll, setShowAll] = useState(false)
  const hasMissing = AMENITIES.some(({ key }) => !room[key])
  const visible = showAll ? AMENITIES : AMENITIES.filter(({ key }) => room[key])

  return (
    <section className="border-b border-line py-8 lg:border-b-0">
      <h2 className="text-xl font-semibold">Tiện nghi</h2>
      <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4">
        {visible.map(({ key, label }) => {
          const Icon = ICONS[key]
          return (
            <li key={key} className={`flex items-center gap-3 ${room[key] ? '' : 'text-muted line-through'}`}>
              <Icon width={22} height={22} className="shrink-0" />
              <span>{label}</span>
              {!room[key] && <span className="sr-only">(không có)</span>}
            </li>
          )
        })}
      </ul>
      {hasMissing && !showAll && (
        <button type="button" className="btn-outline mt-6" onClick={() => setShowAll(true)}>
          Hiển thị tất cả {AMENITIES.length} tiện nghi
        </button>
      )}
    </section>
  )
}

export default RoomAmenities
