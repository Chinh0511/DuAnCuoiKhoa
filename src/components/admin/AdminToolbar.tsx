import { useState, type FormEvent } from 'react'
import { SearchIcon } from '../Icons'

interface AdminToolbarProps {
  addLabel: string
  searchPlaceholder: string
  onAdd: () => void
  onSearch: (keyword: string) => void
}

const AdminToolbar = ({ addLabel, searchPlaceholder, onAdd, onSearch }: AdminToolbarProps) => {
  const [keyword, setKeyword] = useState('')

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    onSearch(keyword.trim())
  }

  return (
    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <button type="button" className="btn-primary self-start" onClick={onAdd}>+ {addLabel}</button>
      <form onSubmit={handleSubmit} className="flex w-full gap-2 sm:max-w-md" role="search">
        <input
          type="search"
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
          placeholder={searchPlaceholder}
          aria-label={searchPlaceholder}
          className="input-base"
        />
        <button type="submit" className="btn-outline px-4" aria-label="Tìm">
          <SearchIcon />
          <span className="hidden sm:inline">Tìm</span>
        </button>
      </form>
    </div>
  )
}

export default AdminToolbar
