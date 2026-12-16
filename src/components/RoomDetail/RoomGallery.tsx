import { HomeIcon } from '../Icons'
import SafeImage from '../SafeImage'

interface RoomGalleryProps {
  src: string
  alt: string
}

const placeholder = (
  <span className="flex h-full flex-col items-center justify-center gap-2 text-muted">
    <HomeIcon width={40} height={40} />
    <span className="text-sm">Chưa có hình ảnh</span>
  </span>
)

const RoomGallery = ({ src, alt }: RoomGalleryProps) => (
  <div className="mt-6 aspect-4/3 overflow-hidden rounded-2xl md:aspect-2/1">
    <SafeImage src={src} alt={alt} loading="eager" className="h-full w-full object-cover" fallback={placeholder} />
  </div>
)

export default RoomGallery
