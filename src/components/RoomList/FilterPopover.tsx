import { useId, type ReactNode } from 'react'
import { usePopover } from '../../hooks/usePopover'
import { chipClass } from './chipClass'

interface FilterPopoverProps {
  label: string
  isActive: boolean
  children: ReactNode
}

const FilterPopover = ({ label, isActive, children }: FilterPopoverProps) => {
  const { ref, isOpen, toggle, onKeyDown } = usePopover()
  const panelId = useId()

  return (
    <div ref={ref} className="sm:relative" onKeyDown={onKeyDown}>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-controls={isOpen ? panelId : undefined}
        className={chipClass(isActive || isOpen)}
        onClick={toggle}
      >
        {label}
      </button>
      {isOpen && (
        <div
          id={panelId}
          role="dialog"
          aria-label={label}
          className="animate-fade-in absolute left-0 top-full z-20 mt-2 max-h-80 w-72 max-w-[calc(100vw-2rem)] overflow-auto rounded-2xl border border-line bg-white p-4 shadow-xl"
        >
          {children}
        </div>
      )}
    </div>
  )
}

export default FilterPopover
