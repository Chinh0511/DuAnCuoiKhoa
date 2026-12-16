import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Room } from '../../types/models'
import { formatPrice } from '../../utils/format'
import { HeartIcon } from '../Icons'
import SafeImage from '../SafeImage'
import { AMENITIES } from '../../utils/amenities'

interface RoomCardProps {
  room: Room
  provinceName: string
  search: string
}

const RoomCard = ({ room, provinceName, search }: RoomCardProps) => {
  const [isLiked, setIsLiked] = useState(false)
  const amenities = AMENITIES.filter(({ key }) => room[key]).map(({ label }) => label)

  return (
    <article className="relative flex flex-col gap-4 border-b border-line py-6 md:flex-row">
      <div className="aspect-[3/2] w-full shrink-0 overflow-hidden rounded-xl bg-soft md:aspect-auto md:h-48 md:w-[300px] lg:w-48 xl:w-[300px]">
        <SafeImage src={room.hinhAnh} alt={room.tenPhong} className="h-full w-full object-cover" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col pr-10">
        <p className="text-sm text-muted">Toàn bộ căn hộ dịch vụ{provinceName && ` tại ${provinceName}`}</p>
        <h3 className="truncate text-lg">
          <Link to={`/room/${room.id}${search}`} className="after:absolute after:inset-0">{room.tenPhong}</Link>
        </h3>
        <hr className="my-3 w-10 border-line" />
        <p className="text-sm text-muted">
          {room.khach} khách · {room.phongNgu} phòng ngủ · {room.giuong} giường · {room.phongTam} phòng tắm
        </p>
        {amenities.length > 0 && <p className="text-sm text-muted">{amenities.join(' · ')}</p>}
        <p className="mt-4 text-right md:mt-auto">
          <span className="text-lg font-semibold">{formatPrice(room.giaTien)}</span> / đêm
        </p>
      </div>
      <button
        type="button"
        aria-label="Yêu thích"
        aria-pressed={isLiked}
        onClick={() => setIsLiked((value) => !value)}
        className="absolute right-0 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-soft max-md:right-2 max-md:top-8 max-md:bg-white/90"
      >
        <HeartIcon className={isLiked ? 'text-primary' : ''} fill={isLiked ? 'currentColor' : 'none'} />
      </button>
    </article>
  )
}

export default RoomCard
