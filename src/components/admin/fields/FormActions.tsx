interface FormActionsProps {
  isSubmitting: boolean
  isEdit: boolean
  onCancel: () => void
}

const FormActions = ({ isSubmitting, isEdit, onCancel }: FormActionsProps) => (
  <div className="mt-6 flex justify-end gap-3 sm:col-span-2">
    <button type="button" className="btn-outline" onClick={onCancel}>Hủy</button>
    <button type="submit" className="btn-primary" disabled={isSubmitting}>
      {isSubmitting ? 'Đang lưu...' : isEdit ? 'Cập nhật' : 'Thêm'}
    </button>
  </div>
)

export default FormActions
