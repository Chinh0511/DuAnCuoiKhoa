import { useEffect, useMemo, useState } from 'react'
import { toast } from 'sonner'
import { useAppSelector } from '../../redux/hooks'
import { deleteComment, getAllComments } from '../../services/commentService'
import { getErrorMessage } from '../../utils/format'
import ConfirmDialog from '../ConfirmDialog'
import type { Comment } from '../../types/models'
import { sortNewestFirst } from '../../utils/booking'
import ErrorState from '../ErrorState'
import Spinner from '../Spinner'
import CommentForm from './CommentForm'
import RatingBadge from './RatingBadge'
import ReviewItem from './ReviewItem'

interface RoomReviewsProps {
  roomId: number
  rating: number
  comments: { data: Comment[]; setData: (data: Comment[]) => void; isLoading: boolean; error: string; reload: () => void }
  onAdded: (comment: Comment) => void
}

const PREVIEW_COUNT = 6

const RoomReviews = ({ roomId, rating, comments, onAdded }: RoomReviewsProps) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const sorted = useMemo(() => sortNewestFirst(comments.data), [comments.data])
  const userId = useAppSelector((state) => state.userReducer.userLogin?.id)
  const [owners, setOwners] = useState<Record<number, number>>({})
  const [deleting, setDeleting] = useState<Comment | null>(null)
  const visible = isExpanded ? sorted : sorted.slice(0, PREVIEW_COUNT)

  // Comment list API omits the author id, so map it from the full list (non-admin owners need it)
  useEffect(() => {
    if (userId === undefined) return
    let isCurrent = true
    getAllComments()
      .then((all) => {
        if (!isCurrent) return
        const map: Record<number, number> = {}
        all.forEach((item) => {
          if (item.maPhong === roomId) map[item.id] = item.maNguoiBinhLuan
        })
        setOwners((prev) => ({ ...map, ...prev }))
      })
      .catch(() => undefined)
    return () => {
      isCurrent = false
    }
  }, [roomId, userId])

  const handleAdded = (comment: Comment) => {
    if (userId !== undefined) setOwners((prev) => ({ ...prev, [comment.id]: userId }))
    onAdded(comment)
  }

  const handleUpdated = (updated: Comment) =>
    comments.setData(comments.data.map((item) => (item.id === updated.id ? updated : item)))

  const confirmDelete = async () => {
    if (!deleting) return
    try {
      await deleteComment(deleting.id)
      comments.setData(comments.data.filter((item) => item.id !== deleting.id))
      toast.success('Đã xóa bình luận')
    } catch (error) {
      toast.error(getErrorMessage(error))
    }
    setDeleting(null)
  }

  const renderList = () => {
    if (comments.isLoading) return <Spinner />
    if (comments.error) return <div className="mt-6"><ErrorState message={comments.error} onRetry={comments.reload} /></div>
    if (!sorted.length) {
      return <p className="mt-4 text-muted">Chưa có bình luận nào. Hãy là người đầu tiên chia sẻ trải nghiệm!</p>
    }
    return (
      <>
        <ul className="mt-8 grid gap-x-16 gap-y-10 md:grid-cols-2">
          {visible.map((comment) => (
            <ReviewItem key={comment.id} comment={comment} roomId={roomId} ownerId={owners[comment.id]} onUpdated={handleUpdated} onDelete={setDeleting} />
          ))}
        </ul>
        {sorted.length > PREVIEW_COUNT && !isExpanded && (
          <button type="button" className="btn-outline mt-8" onClick={() => setIsExpanded(true)}>
            Hiển thị tất cả {sorted.length} đánh giá
          </button>
        )}
      </>
    )
  }

  return (
    <section id="reviews" className="scroll-mt-24 border-t border-line py-10">
      <h2>
        <RatingBadge rating={rating} reviewCount={sorted.length} className="text-xl" />
      </h2>
      {renderList()}
      <CommentForm roomId={roomId} onAdded={handleAdded} />
      <ConfirmDialog
        message="Bạn có chắc muốn xóa bình luận này?"
        isOpen={Boolean(deleting)}
        onCancel={() => setDeleting(null)}
        onConfirm={confirmDelete}
      />
    </section>
  )
}

export default RoomReviews
