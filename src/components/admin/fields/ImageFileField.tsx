import FieldShell from '../../FieldShell'
import { getFieldAria } from '../../fieldProps'

interface ImageFileFieldProps {
  name: string
  error?: string
  onChange: (file: File | null) => void
}

const ImageFileField = ({ name, error, onChange }: ImageFileFieldProps) => (
  <FieldShell label="Tải ảnh lên (tối đa 1MB)" name={name} error={error}>
    <input
      {...getFieldAria(name, error)}
      type="file"
      accept="image/*"
      onChange={(event) => onChange(event.target.files?.[0] ?? null)}
      className="block w-full text-sm file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-soft file:px-4 file:py-2.5 file:font-medium hover:file:bg-line"
    />
  </FieldShell>
)

export default ImageFileField
