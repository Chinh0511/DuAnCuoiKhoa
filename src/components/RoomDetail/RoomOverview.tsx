import { useState } from 'react'
import { toast } from 'sonner'
import type { Room } from '../../types/models'
import Avatar from '../Avatar'
import { AwardIcon, CalendarIcon, HomeIcon, SparklesIcon } from '../Icons'

const DESCRIPTION_LIMIT = 300

const highlights = [
  { icon: HomeIcon, title: 'Toàn bộ nhà', text: 'Bạn sẽ có chung cư cao cấp cho riêng mình.' },
  {
    icon: SparklesIcon,
    title: 'Vệ sinh tăng cường',
    text: 'Chủ nhà này đã cam kết thực hiện quy trình vệ sinh tăng cường 5 bước của Airbnb.',
  },
  {
    icon: AwardIcon,
    title: 'Chủ nhà siêu cấp',
    text: 'Chủ nhà siêu cấp là những chủ nhà có kinh nghiệm, được đánh giá cao và là những người cam kết mang lại quãng thời gian ở tuyệt vời cho khách.',
  },
  { icon: CalendarIcon, title: 'Miễn phí hủy trong 48 giờ', text: '' },
]

const RoomOverview = ({ room }: { room: Room }) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const description = room.moTa?.trim() || 'Chủ nhà chưa cập nhật mô tả cho chỗ ở này.'
  const isLong = description.length > DESCRIPTION_LIMIT

  return (
    <>
      <section className="flex items-start justify-between gap-4 border-b border-line pb-6">
        <div>
          <h2 className="text-xl font-semibold">Toàn bộ căn hộ. Chủ nhà siêu cấp</h2>
          <p className="mt-1 text-muted">
            {room.khach} khách · {room.phongNgu} phòng ngủ · {room.giuong} giường · {room.phongTam} phòng tắm
          </p>
        </div>
        <Avatar name="Host" className="h-12 w-12 text-lg" />
      </section>

      <ul className="space-y-6 border-b border-line py-8">
        {highlights.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex gap-4">
            <Icon width={24} height={24} className="mt-0.5 shrink-0" />
            <div>
              <p className="font-semibold">{title}</p>
              {text && <p className="mt-0.5 text-sm text-muted">{text}</p>}
            </div>
          </li>
        ))}
      </ul>

      <section className="border-b border-line py-8">
        <button type="button" className="btn-outline mb-4" onClick={() => toast.info('Nội dung đã ở Tiếng Việt')}>
          Dịch sang Tiếng Việt
        </button>
        <p className={`whitespace-pre-line leading-relaxed ${isExpanded ? '' : 'line-clamp-4'}`}>{description}</p>
        {isLong && (
          <button
            type="button"
            className="mt-3 inline-flex min-h-10 items-center font-semibold underline transition hover:text-muted"
            aria-expanded={isExpanded}
            onClick={() => setIsExpanded((value) => !value)}
          >
            {isExpanded ? 'Thu gọn' : 'Hiển thị thêm >'}
          </button>
        )}
      </section>
    </>
  )
}

export default RoomOverview
