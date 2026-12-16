import type { ReactNode } from 'react'

export interface DetailRow {
  label: string
  value: string | number
}

interface DetailListProps {
  rows: DetailRow[]
  header?: ReactNode
}

const DetailList = ({ rows, header }: DetailListProps) => (
  <div>
    {header && <div className="mb-4 flex justify-center">{header}</div>}
    <dl className="divide-y divide-line text-sm">
      {rows.map(({ label, value }) => (
        <div key={label} className="flex justify-between gap-4 py-2.5">
          <dt className="shrink-0 text-muted">{label}</dt>
          <dd className="break-words text-right font-medium">{value}</dd>
        </div>
      ))}
    </dl>
  </div>
)

export default DetailList
