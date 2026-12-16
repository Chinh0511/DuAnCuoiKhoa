import type { FormEvent } from 'react'
import { toast } from 'sonner'
import { number, object, string } from 'yup'
import { useAdminForm } from '../../../hooks/useAdminForm'
import { createBooking, getBookings, updateBooking } from '../../../services/bookingService'
import { getRoomById } from '../../../services/roomService'
import type { Booking } from '../../../types/models'
import FormField from '../../FormField'
import FormActions from '../fields/FormActions'
import { bindField } from '../fields/bindField'
import { toDateValue } from '../fields/toDateValue'
import { todayInput } from '../../../utils/date'
import { findConflict } from '../../../utils/booking'

interface BookingFormProps {
  item: Booking | null
  onSaved: () => void
  onCancel: () => void
}

type BookingFormValues = Omit<Booking, 'id' | 'maPhong' | 'maNguoiDung'> & { maPhong: number | ''; maNguoiDung: number | '' }

const positiveId = (label: string) =>
  number().typeError(`Vui lòng nhập ${label}`).integer('Phải là số nguyên').min(1, `${label} không hợp lệ`).required(`Vui lòng nhập ${label}`)

const buildSchema = (isEdit: boolean) =>
  object({
    maPhong: positiveId('mã phòng'),
    maNguoiDung: positiveId('mã người dùng'),
    ngayDen: string()
      .required('Vui lòng chọn ngày đến')
      .test('not-past', 'Ngày đến không được trước hôm nay', (value) => isEdit || !value || value >= todayInput()),
    ngayDi: string()
      .required('Vui lòng chọn ngày đi')
      .test('after', 'Ngày đi phải sau ngày đến', (value, context) => !value || !context.parent.ngayDen || value > context.parent.ngayDen),
    soLuongKhach: number().typeError('Phải là số').integer('Phải là số nguyên').min(1, 'Tối thiểu 1 khách').required('Bắt buộc'),
  })


const findBookingError = async ({ maPhong, ngayDen, ngayDi, soLuongKhach }: BookingFormValues, editing: Booking | null) => {
  const room = await getRoomById(Number(maPhong)).catch(() => null)
  if (!room) return 'Không tìm thấy phòng'
  if (Number(soLuongKhach) > room.khach) return `Phòng này chỉ cho tối đa ${room.khach} khách`
  const others = (await getBookings()).filter((booking) => booking.maPhong === room.id && booking.id !== editing?.id)
  return findConflict(others, ngayDen, ngayDi) ? 'Phòng đã có người đặt trong khoảng thời gian này' : ''
}

const BookingForm = ({ item, onSaved, onCancel }: BookingFormProps) => {
  const formik = useAdminForm<BookingFormValues>({
    initialValues: {
      maPhong: item?.maPhong ?? '',
      maNguoiDung: item?.maNguoiDung ?? '',
      ngayDen: toDateValue(item?.ngayDen),
      ngayDi: toDateValue(item?.ngayDi),
      soLuongKhach: item?.soLuongKhach ?? 1,
    },
    validationSchema: buildSchema(Boolean(item)),
    save: (values) => {
      const payload = { ...values, maPhong: Number(values.maPhong), maNguoiDung: Number(values.maNguoiDung) }
      return item ? updateBooking(item.id, { ...payload, id: item.id }) : createBooking(payload)
    },
    onSaved,
  })
  const field = bindField(formik)

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    const errors = await formik.validateForm()
    const message = Object.keys(errors).length ? '' : await findBookingError(formik.values, item).catch(() => '')
    if (message) toast.error(message)
    else formik.handleSubmit()
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      <FormField label="Mã phòng" type="number" min={1} {...field('maPhong')} />
      <FormField label="Mã người dùng" type="number" min={1} {...field('maNguoiDung')} />
      <FormField label="Ngày đến" type="date" {...field('ngayDen')} />
      <FormField label="Ngày đi" type="date" {...field('ngayDi')} />
      <FormField label="Số lượng khách" type="number" min={1} className="sm:col-span-2" {...field('soLuongKhach')} />
      <FormActions isSubmitting={formik.isSubmitting} isEdit={Boolean(item)} onCancel={onCancel} />
    </form>
  )
}

export default BookingForm
