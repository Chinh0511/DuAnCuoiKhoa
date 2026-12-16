import Modal from './Modal'

interface ConfirmDialogProps {
  message: string
  isOpen: boolean
  onCancel: () => void
  onConfirm: () => void
}

const ConfirmDialog = ({ message, isOpen, onCancel, onConfirm }: ConfirmDialogProps) => (
  <Modal isOpen={isOpen} title="Xác nhận" onClose={onCancel}>
    <p className="text-muted">{message}</p>
    <div className="mt-6 flex justify-end gap-3">
      <button type="button" className="btn-outline" onClick={onCancel}>Hủy</button>
      <button type="button" className="btn-primary" onClick={onConfirm}>Đồng ý</button>
    </div>
  </Modal>
)

export default ConfirmDialog
