import { toast } from 'sonner'
import type { ReactNode } from 'react'
import { type AdminList } from '../../hooks/useAdminList'
import ConfirmDialog from '../ConfirmDialog'
import Modal from '../Modal'
import Pagination from '../Pagination'
import AdminToolbar from './AdminToolbar'
import DataTable, { type Column } from './DataTable'
import RowActions from './RowActions'

interface AdminListPageProps<T extends { id: number }> {
  title: string
  addLabel: string
  searchPlaceholder: string
  formTitle: (item: T | null) => string
  viewTitle?: string
  formSize?: 'md' | 'lg'
  getItemLabel: (item: T) => string
  list: AdminList<T>
  columns: Column<T>[]
  deleteMessage: string
  getDeleteBlockReason?: (item: T) => string | null
  renderForm: (item: T | null) => ReactNode
  renderView?: (item: T) => ReactNode
}

const AdminListPage = <T extends { id: number }>({
  title,
  addLabel,
  searchPlaceholder,
  formTitle,
  viewTitle = 'Chi tiết',
  formSize,
  getItemLabel,
  list,
  columns,
  deleteMessage,
  getDeleteBlockReason,
  renderForm,
  renderView,
}: AdminListPageProps<T>) => {
  const requestDelete = (item: T) => {
    const reason = getDeleteBlockReason?.(item)
    if (reason) toast.error(reason)
    else list.askDelete(item)
  }

  const actionColumn: Column<T> = {
    key: 'actions',
    title: 'Thao tác',
    render: (item) => (
      <RowActions
        itemLabel={getItemLabel(item)}
        onView={renderView && (() => list.openView(item))}
        onEdit={() => list.openEdit(item)}
        onDelete={() => requestDelete(item)}
      />
    ),
  }

  return (
    <section>
      <h2 className="mb-5 text-2xl font-semibold">{title}</h2>
      <AdminToolbar addLabel={addLabel} searchPlaceholder={searchPlaceholder} onAdd={list.openCreate} onSearch={list.search} />
      <DataTable columns={[...columns, actionColumn]} rows={list.rows}
        isLoading={list.isLoading}
        getRowKey={(item) => item.id}
        emptyText={list.hasError ? 'Không tải được dữ liệu' : undefined}
        emptyDescription={list.hasError ? 'Vui lòng thử lại sau' : undefined}
      />
      <Pagination currentPage={list.pageIndex} totalPages={list.totalPages} onPageChange={list.setPageIndex} />
      <Modal isOpen={Boolean(list.formState)} title={formTitle(list.formState?.item ?? null)} size={formSize} onClose={list.closeForm}>
        {list.formState && renderForm(list.formState.item)}
      </Modal>
      <Modal isOpen={Boolean(list.viewing)} title={viewTitle} onClose={list.closeView}>
        {list.viewing && renderView?.(list.viewing)}
      </Modal>
      <ConfirmDialog message={deleteMessage} isOpen={Boolean(list.deleting)} onCancel={list.cancelDelete} onConfirm={list.confirmDelete} />
    </section>
  )
}

export default AdminListPage
