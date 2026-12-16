interface RowActionsProps {
  itemLabel: string
  onView?: () => void
  onEdit: () => void
  onDelete: () => void
}

const baseClass = 'min-h-10 rounded-md px-3 py-1.5 text-xs font-semibold text-white transition'

const RowActions = ({ itemLabel, onView, onEdit, onDelete }: RowActionsProps) => (
  <div className="flex gap-2 whitespace-nowrap">
    {onView && (
      <button type="button" onClick={onView} className={`${baseClass} bg-emerald-600 hover:bg-emerald-700`} aria-label={`Xem thông tin chi tiết ${itemLabel}`}>
        Xem thông tin chi tiết
      </button>
    )}
    <button type="button" onClick={onEdit} className={`${baseClass} bg-amber-500 hover:bg-amber-600`} aria-label={`Sửa ${itemLabel}`}>
      Sửa
    </button>
    <button type="button" onClick={onDelete} className={`${baseClass} bg-primary hover:bg-primary-dark`} aria-label={`Xóa ${itemLabel}`}>
      X
    </button>
  </div>
)

export default RowActions
