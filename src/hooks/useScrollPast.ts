import { useEffect, useState } from 'react'

/** `true` cuando el scroll vertical supera `offset` píxeles. */
export function useScrollPast(offset: number): boolean {
  const [past, setPast] = useState(false)

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > offset)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [offset])

  return past
}
