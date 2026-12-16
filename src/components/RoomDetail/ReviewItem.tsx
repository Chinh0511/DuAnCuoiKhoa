import { useLayoutEffect, useRef, useState } from 'react'
import { useAppSelector } from '../../redux/hooks'
import type { Comment } from '../../types/models'
import { STAR_VALUES } from '../../utils/booking'
import { formatMonthYear } from '../../utils/format'
import Avatar from '../Avatar'
import { ChevronRightIcon, StarIcon } from '../Icons'
import CommentForm from './CommentForm'

interface ReviewItemProps {
  comment: Comment
  roomId: number
  ownerId?: number
  onUpdated: (comment: Comment) => void
  onDelete: (comment: Comment) => void
}

const actionClass = 'inline-flex min-h-10 items-center px-2 text-sm font-semibold underline transition hover:text-muted'

const ReviewItem = ({ comment, roomId, ownerId, onUpdated, onDelete }: ReviewItemProps) => {
  const canManage = useAppSelector((state) => {
    const user = state.userReducer.userLogin
    return Boolean(user) && (user?.role === 'ADMIN' || (ownerId !== undefined && ownerId === user?.id))
  })
  const [isEditing, setIsEditing] = useState(false)
  const textRef = useRef<HTMLParagraphElement>(null)
  const [isClamped, setIsClamped] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)

  // shortcut: measured once per text, not on resize; add a ResizeObserver if layout changes matter.
  useLayoutEffect(() => {
    const element = textRef.current
    if (element) setIsClamped(element.scrollHeight > element.clientHeight + 1)
  }, [comment.noiDung])

  return (
    <li className="animate-fade-in">
      <div className="flex items-center gap-3">
        <Avatar src={comment.avatar} name={comment.tenNguoiBinhLuan} className="h-12 w-12" />
        <div className="min-w-0">
          <p className="truncate font-semibold">{comment.tenNguoiBinhLuan || 'Khách ẩn danh'}</p>
          <p className="text-sm text-muted">{formatMonthYear(comment.ngayBinhLuan)}</p>
        </div>
      </div>
      {isEditing ? (
        <CommentForm
          roomId={roomId}
          editing={comment}
          ownerId={ownerId}
          onAdded={(updated) => {
            onUpdated(updated)
            setIsEditing(false)
          }}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <>
          <div className="mt-3 flex" role="img" aria-label={`${comment.saoBinhLuan} trên 5 sao`}>
            {STAR_VALUES.map((star) => (
              <StarIcon key={star} width={14} height={14} className={star <= comment.saoBinhLuan ? 'text-ink' : 'text-line'} />
            ))}
          </div>
          <p ref={textRef} className={`mt-2 break-words leading-relaxed ${isExpanded ? '' : 'line-clamp-4'}`}>
            {comment.noiDung}
          </p>
          {isClamped && (
            <button
              type="button"
              className="mt-2 inline-flex min-h-10 items-center gap-1 font-semibold underline transition hover:text-muted"
              aria-expanded={isExpanded}
              onClick={() => setIsExpanded((value) => !value)}
            >
              {isExpanded ? 'Thu gọn' : 'Hiển thị thêm'}
              <ChevronRightIcon width={16} height={16} className={`transition ${isExpanded ? '-rotate-90' : ''}`} />
            </button>
          )}
          {canManage && (
            <div className="-ml-2 flex gap-1">
              <button type="button" className={actionClass} aria-label="Sửa bình luận" onClick={() => setIsEditing(true)}>Sửa</button>
              <button type="button" className={actionClass} aria-label="Xóa bình luận" onClick={() => onDelete(comment)}>Xóa</button>
            </div>
          )}
        </>
      )}
    </li>
  )
}

export default ReviewItem
