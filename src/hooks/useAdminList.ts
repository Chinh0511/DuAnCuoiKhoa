import { useCallback, useState } from 'react'
import { toast } from 'sonner'
import type { PagedResult, PageQuery } from '../types/models'
import { getErrorMessage } from '../utils/format'
import { useFetch } from './useFetch'

export const ADMIN_PAGE_SIZE = 10

const emptyPage: PagedResult<never> = { pageIndex: 1, pageSize: ADMIN_PAGE_SIZE, totalRow: 0, keywords: null, data: [] }

// `fetchPage` must be a stable reference (module-level service function).
export const useAdminList = <T extends { id: number }>(
  fetchPage: (query: PageQuery) => Promise<PagedResult<T>>,
  removeItem: (id: number) => Promise<unknown>,
) => {
  const [pageIndex, setPageIndex] = useState(1)
  const [keyword, setKeyword] = useState('')
  const [formState, setFormState] = useState<{ item: T | null } | null>(null)
  const [viewing, setViewing] = useState<T | null>(null)
  const [deleting, setDeleting] = useState<T | null>(null)

  const fetcher = useCallback(
    () =>
      fetchPage({ pageIndex, pageSize: ADMIN_PAGE_SIZE, keyword }).catch((err) => {
        toast.error(getErrorMessage(err), { id: 'admin-list-error' })
        throw err
      }),
    [fetchPage, pageIndex, keyword],
  )
  const { data, isLoading, error, reload } = useFetch<PagedResult<T>>(fetcher, emptyPage)

  const search = useCallback((value: string) => {
    setKeyword(value)
    setPageIndex(1)
  }, [])

  const closeForm = useCallback(() => setFormState(null), [])
  const closeView = useCallback(() => setViewing(null), [])
  const cancelDelete = useCallback(() => setDeleting(null), [])

  const handleSaved = () => {
    if (formState?.item) toast.success('Cập nhật thành công')
    else {
      toast.success('Thêm mới thành công')
      setPageIndex(1)
    }
    closeForm()
    reload()
  }

  const confirmDelete = async () => {
    if (!deleting) return
    try {
      await removeItem(deleting.id)
      toast.success('Xóa thành công')
      if (data.data.length === 1 && pageIndex > 1) setPageIndex(pageIndex - 1)
      else reload()
    } catch (err) {
      toast.error(getErrorMessage(err))
    } finally {
      setDeleting(null)
    }
  }

  return {
    rows: error ? emptyPage.data : data.data,
    hasError: Boolean(error),
    totalPages: Math.ceil(data.totalRow / ADMIN_PAGE_SIZE),
    pageIndex,
    setPageIndex,
    isLoading,
    search,
    formState,
    viewing,
    deleting,
    openCreate: () => setFormState({ item: null }),
    openEdit: (item: T) => setFormState({ item }),
    openView: (item: T) => setViewing(item),
    askDelete: (item: T) => setDeleting(item),
    closeForm,
    closeView,
    cancelDelete,
    handleSaved,
    confirmDelete,
  }
}

export type AdminList<T extends { id: number }> = ReturnType<typeof useAdminList<T>>
