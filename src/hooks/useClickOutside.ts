import { useEffect, type RefObject } from 'react'

export const useClickOutside = (ref: RefObject<HTMLElement | null>, onOutside: () => void) => {
  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) onOutside()
    }
    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [ref, onOutside])
}
