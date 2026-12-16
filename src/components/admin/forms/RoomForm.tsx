import { boolean, number, object, string } from 'yup'
import { useAdminForm } from '../../../hooks/useAdminForm'
import { createRoom, updateRoom, uploadRoomImage } from '../../../services/roomService'
import type { Location, Room } from '../../../types/models'
import { AMENITIES } from '../../../utils/amenities'
import { formatLocation } from '../../../utils/format'
import FormField from '../../FormField'
import CheckboxField from '../fields/CheckboxField'
import FormActions from '../fields/FormActions'
import ImageFileField from '../fields/ImageFileField'
import SelectField from '../fields/SelectField'
import TextAreaField from '../fields/TextAreaField'
import { bindField, bindFileField } from '../fields/bindField'
import { imageFileSchema } from '../fields/imageFileSchema'
import { saveImageSafely } from '../fields/saveImageSafely'

interface RoomFormProps {
  item: Room | null
  locations: Location[]
  isLoadingLocations: boolean
  onSaved: () => void
  onCancel: () => void
}

type RoomFormValues = Omit<Room, 'id'> & { file: File | null }

const count = (label: string) => number().typeError('Phải là số').integer('Phải là số nguyên').min(1, `${label} tối thiểu 1`).required('Bắt buộc')

const schema = object({
  tenPhong: string().trim().required('Vui lòng nhập tên phòng'),
  maViTri: number().typeError('Vui lòng chọn vị trí').min(1, 'Vui lòng chọn vị trí').required('Vui lòng chọn vị trí'),
  khach: count('Khách'),
  phongNgu: count('Phòng ngủ'),
  giuong: count('Giường'),
  phongTam: count('Phòng tắm'),
  giaTien: number().typeError('Phải là số').moreThan(0, 'Giá phải lớn hơn 0').required('Vui lòng nhập giá'),
  moTa: string().trim().required('Vui lòng nhập mô tả'),
  hinhAnh: string().url('URL ảnh không hợp lệ'),
  file: imageFileSchema,
  ...Object.fromEntries(AMENITIES.map(({ key }) => [key, boolean()])),
})

const RoomForm = ({ item, locations, isLoadingLocations, onSaved, onCancel }: RoomFormProps) => {
  const formik = useAdminForm<RoomFormValues>({
    initialValues: {
      tenPhong: item?.tenPhong ?? '',
      maViTri: item?.maViTri ?? 0,
      khach: item?.khach ?? 1,
      phongNgu: item?.phongNgu ?? 1,
      giuong: item?.giuong ?? 1,
      phongTam: item?.phongTam ?? 1,
      giaTien: item?.giaTien ?? 0,
      moTa: item?.moTa ?? '',
      mayGiat: item?.mayGiat ?? false,
      banLa: item?.banLa ?? false,
      tivi: item?.tivi ?? false,
      dieuHoa: item?.dieuHoa ?? false,
      wifi: item?.wifi ?? false,
      bep: item?.bep ?? false,
      doXe: item?.doXe ?? false,
      hoBoi: item?.hoBoi ?? false,
      banUi: item?.banUi ?? false,
      hinhAnh: item?.hinhAnh ?? '',
      file: null,
    },
    validationSchema: schema,
    save: async ({ file, ...payload }) => {
      const saved = item ? await updateRoom(item.id, { ...payload, id: item.id }) : await createRoom(payload)
      if (file) await saveImageSafely(() => uploadRoomImage(item?.id ?? saved.id, file))
    },
    onSaved,
  })
  const field = bindField(formik)
  const numberField = (name: 'khach' | 'phongNgu' | 'giuong' | 'phongTam' | 'giaTien') => ({ ...field(name), type: 'number', min: name === 'giaTien' ? 0 : 1 })

  return (
    <form onSubmit={formik.handleSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      <FormField label="Tên phòng" className="sm:col-span-2" {...field('tenPhong')} />
      <SelectField
        label="Vị trí"
        className="sm:col-span-2"
        disabled={isLoadingLocations}
        {...field('maViTri')}
        onChange={(event) => formik.setFieldValue('maViTri', Number(event.target.value))}
      >
        <option value={0}>{isLoadingLocations ? 'Đang tải...' : '-- Chọn vị trí --'}</option>
        {locations.map((location) => (
          <option key={location.id} value={location.id}>{formatLocation(location)}</option>
        ))}
      </SelectField>
      <FormField label="Khách tối đa" {...numberField('khach')} />
      <FormField label="Phòng ngủ" {...numberField('phongNgu')} />
      <FormField label="Giường" {...numberField('giuong')} />
      <FormField label="Phòng tắm" {...numberField('phongTam')} />
      <FormField label="Giá tiền (USD)" className="sm:col-span-2" {...numberField('giaTien')} />
      <TextAreaField label="Mô tả" className="sm:col-span-2" {...field('moTa')} />
      <fieldset className="sm:col-span-2">
        <legend className="mb-1 text-sm font-medium">Tiện ích</legend>
        <div className="grid grid-cols-2 gap-x-4 sm:grid-cols-3">
          {AMENITIES.map(({ key, label }) => (
            <CheckboxField key={key} label={label} name={key} checked={formik.values[key]} onChange={formik.handleChange} />
          ))}
        </div>
      </fieldset>
      <FormField label="Hình ảnh (URL)" className="sm:col-span-2" {...field('hinhAnh')} />
      <div className="sm:col-span-2">
        <ImageFileField {...bindFileField(formik)} />
      </div>
      <FormActions isSubmitting={formik.isSubmitting} isEdit={Boolean(item)} onCancel={onCancel} />
    </form>
  )
}

export default RoomForm
