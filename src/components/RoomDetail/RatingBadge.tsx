import { formatRating } from '../../utils/booking'
import { StarIcon } from '../Icons'

interface RatingBadgeProps {
  rating: number
  reviewCount: number
  reviewsHref?: string
  className?: string
}

const RatingBadge = ({ rating, reviewCount, reviewsHref, className = 'text-sm' }: RatingBadgeProps) => {
  const countText = `${reviewCount} đánh giá`

  return (
    <span className={`inline-flex flex-wrap items-center gap-x-1.5 font-semibold ${className}`}>
      <StarIcon width="1em" height="1em" className="text-primary" />
      {rating ? formatRating(rating) : 'Chưa có đánh giá'}
      {reviewCount > 0 && (
        <span>
          ({reviewsHref ? <a href={reviewsHref} className="underline transition hover:text-muted">{countText}</a> : countText})
        </span>
      )}
    </span>
  )
}

export default RatingBadge
