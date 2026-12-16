import { useFormik } from 'formik'
import { Link, useLocation } from 'react-router-dom'
import { toast } from 'sonner'
import * as Yup from 'yup'
import { useAppSelector } from '../../redux/hooks'
import { createComment, updateComment } from '../../services/commentService'
import type { Comment } from '../../types/models'
import { getErrorMessage } from '../../utils/format'
import Avatar from '../Avatar'
import StarRating from './StarRating'

interface CommentFormProps {
  roomId: number
  onAdded: (comment: Comment) => void
  editing?: Comment
  ownerId?: number
  onCancel?: () => void
}

const validationSchema = Yup.object({
  saoBinhLuan: Yup.number().min(1, 'Vui lòng chọn số sao').max(5),
  noiDung: Yup.string()
    .trim()
    .required('Vui lòng nhập nội dung bình luận')
    .min(10, 'Bình luận phải có ít nhất 10 ký tự')
    .max(500, 'Bình luận tối đa 500 ký tự'),
})

const CommentForm = ({ roomId, onAdded, editing, ownerId, onCancel }: CommentFormProps) => {
  const userLogin = useAppSelector((state) => state.userReducer.userLogin)
  const location = useLocation()
  const formik = useFormik({
    initialValues: { saoBinhLuan: editing?.saoBinhLuan ?? 0, noiDung: editing?.noiDung ?? '' },
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      if (!userLogin) return
      const payload = {
        maPhong: roomId,
        maNguoiBinhLuan: editing ? (ownerId ?? userLogin.id) : userLogin.id,
        ngayBinhLuan: editing?.ngayBinhLuan ?? new Date().toISOString(),
        noiDung: values.noiDung.trim(),
        saoBinhLuan: values.saoBinhLuan,
      }
      try {
        if (editing) {
          await updateComment(editing.id, payload)
          onAdded({ ...editing, noiDung: payload.noiDung, saoBinhLuan: payload.saoBinhLuan })
          toast.success('Đã cập nhật bình luận')
          return
        }
        const created = await createComment(payload)
        onAdded({
          ...payload,
          id: created?.id ?? Date.now(),
          tenNguoiBinhLuan: userLogin.name,
          avatar: userLogin.avatar ?? '',
        })
        resetForm()
        toast.success('Đã gửi bình luận')
      } catch (error) {
        toast.error(getErrorMessage(error))
      }
    },
  })

  if (!userLogin) {
    if (editing) return null
    return (
      <p className="mt-10 rounded-xl bg-soft p-5 text-center">
        <Link to="/login" state={{ from: location.pathname + location.search }} className="font-semibold underline">
          Đăng nhập để bình luận
        </Link>
      </p>
    )
  }

  const { errors, touched } = formik
  const fieldId = editing ? `noiDung-${editing.id}` : 'noiDung'
  const noiDungError = touched.noiDung ? errors.noiDung : ''
  const starError = touched.saoBinhLuan ? errors.saoBinhLuan : ''

  return (
    <form onSubmit={formik.handleSubmit} className={`${editing ? 'mt-3' : 'mt-10'} flex gap-4`} noValidate>
      {!editing && <Avatar src={userLogin.avatar} name={userLogin.name} className="hidden h-12 w-12 sm:flex" />}
      <div className="min-w-0 flex-1">
        <StarRating
          value={formik.values.saoBinhLuan}
          onChange={(value) => formik.setFieldValue('saoBinhLuan', value)}
          onBlur={() => formik.setFieldTouched('saoBinhLuan', true)}
          describedBy={starError ? `${fieldId}-star-error` : undefined}
        />
        {starError && (
          <p id={`${fieldId}-star-error`} role="alert" className="mt-1 text-sm text-primary">{starError}</p>
        )}
        <label htmlFor={fieldId} className="sr-only">Nội dung bình luận</label>
        <textarea
          id={fieldId}
          rows={4}
          maxLength={500}
          placeholder="Chia sẻ trải nghiệm của bạn về chỗ ở này..."
          aria-invalid={Boolean(noiDungError)}
          aria-describedby={noiDungError ? `${fieldId}-error` : undefined}
          className={`input-base mt-3 resize-y ${noiDungError ? 'border-primary' : ''}`}
          {...formik.getFieldProps('noiDung')}
        />
        <div className="mt-1 flex justify-between gap-4 text-sm">
          <p id={`${fieldId}-error`} role="alert" className="text-primary">{noiDungError}</p>
          <span className="shrink-0 text-muted">{formik.values.noiDung.length}/500</span>
        </div>
        <div className="mt-3 flex gap-3">
          <button type="submit" className="btn-primary" disabled={formik.isSubmitting}>
            {formik.isSubmitting ? 'Đang gửi...' : editing ? 'Lưu' : 'Thêm bình luận'}
          </button>
          {editing && (
            <button type="button" className="btn-outline" onClick={onCancel} disabled={formik.isSubmitting}>Hủy</button>
          )}
        </div>
      </div>
    </form>
  )
}

export default CommentForm
