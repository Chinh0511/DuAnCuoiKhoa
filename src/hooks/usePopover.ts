import { useCallback, useRef, useState, type KeyboardEvent } from 'react'
import { useClickOutside } from './useClickOutside'

export const usePopover = () => {
  const ref = useRef<HTMLDivElement>(null)
  const [isOpen, setIsOpen] = useState(false)
  const close = useCallback(() => setIsOpen(false), [])
  const toggle = useCallback(() => setIsOpen((value) => !value), [])
  useClickOutside(ref, close)

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') close()
  }

  return { ref, isOpen, toggle, onKeyDown }
}
