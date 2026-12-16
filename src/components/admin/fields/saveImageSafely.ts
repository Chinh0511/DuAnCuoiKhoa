import { toast } from 'sonner'

// The record is already saved at this point, so an upload failure must not fail (and re-create) the save.
export const saveImageSafely = async (upload: () => Promise<unknown>) => {
  try {
    await upload()
  } catch {
    toast.warning('Đã lưu nhưng tải ảnh thất bại')
  }
}
