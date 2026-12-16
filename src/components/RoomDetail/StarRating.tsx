import { useState, type FocusEvent, type KeyboardEvent } from 'react'
import { STAR_VALUES } from '../../utils/booking'
import { StarIcon } from '../Icons'

interface StarRatingProps {
  value: number
  onChange: (value: number) => void
  onBlur?: () => void
  describedBy?: string
}

const MAX_STARS = STAR_VALUES.length

const getNextValue = (key: string, value: number) => {
  const next: Record<string, number> = {
    ArrowRight: value + 1,
    ArrowUp: value + 1,
    ArrowLeft: value - 1,
    ArrowDown: value - 1,
    Home: 1,
    End: MAX_STARS,
  }
  return key in next ? Math.min(MAX_STARS, Math.max(1, next[key])) : 0
}

const StarRating = ({ value, onChange, onBlur, describedBy }: StarRatingProps) => {
  const [hovered, setHovered] = useState(0)
  const shown = hovered || value

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const next = getNextValue(event.key, value)
    if (!next) return
    event.preventDefault()
    onChange(next)
    event.currentTarget.querySelectorAll('button')[next - 1]?.focus()
  }

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) onBlur?.()
  }

  const select = (star: number) => {
    setHovered(0)
    onChange(star)
  }

  return (
    <div
      role="radiogroup"
      aria-label="Chọn số sao đánh giá"
      aria-describedby={describedBy}
      className="flex"
      onKeyDown={handleKeyDown}
      onPointerLeave={() => setHovered(0)}
      onBlur={handleBlur}
    >
      {STAR_VALUES.map((star) => (
        <button
          key={star}
          type="button"
          role="radio"
          aria-checked={value === star}
          aria-label={`${star} sao`}
          tabIndex={star === (value || 1) ? 0 : -1}
          className="flex h-10 w-10 items-center justify-center rounded-full transition hover:scale-110 focus-visible:outline-2 focus-visible:outline-ink"
          onClick={() => select(star)}
          onPointerEnter={() => setHovered(star)}
        >
          <StarIcon width={24} height={24} className={star <= shown ? 'text-primary' : 'text-line'} />
        </button>
      ))}
    </div>
  )
}

export default StarRating
