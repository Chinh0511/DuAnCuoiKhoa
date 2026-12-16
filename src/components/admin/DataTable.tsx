import type { ReactNode } from 'react'
import EmptyState from '../EmptyState'
import Spinner from '../Spinner'

export interface Column<T> {
  key: string
  title: string
  render: (item: T) => ReactNode
  className?: string
}

interface DataTableProps<T> {
  columns: Column<T>[]
  rows: T[]
  isLoading: boolean
  getRowKey: (item: T) => number
  emptyText?: string
  emptyDescription?: string
}

const DataTable = <T,>({
  columns,
  rows,
  isLoading,
  getRowKey,
  emptyText = 'Không có dữ liệu',
  emptyDescription = 'Thử thay đổi từ khóa tìm kiếm',
}: DataTableProps<T>) => {
  if (isLoading && !rows.length) return <Spinner />
  if (!rows.length) return <EmptyState title={emptyText} description={emptyDescription} />

  return (
    <div className="relative" aria-busy={isLoading}>
      <div className={`overflow-x-auto rounded-xl border border-line transition-opacity ${isLoading ? 'pointer-events-none opacity-40' : ''}`}>
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-soft text-xs uppercase text-muted">
            <tr>
              {columns.map((column) => (
                <th key={column.key} scope="col" className={`px-4 py-3 font-semibold ${column.className ?? ''}`}>{column.title}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((row) => (
              <tr key={getRowKey(row)} className="animate-fade-in transition hover:bg-soft/60">
                {columns.map((column) => (
                  <td key={column.key} className={`px-4 py-3 align-middle ${column.className ?? ''}`}>{column.render(row)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {isLoading && <div className="absolute inset-0 flex items-center justify-center"><Spinner /></div>}
    </div>
  )
}

export default DataTable
