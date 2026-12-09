import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getLenis } from '../lib/lenis'

export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const lenis = getLenis()

    if (lenis && !reduced) {
      // Мгновенный сброс позиции внутри Lenis — без его анимации
      lenis.scrollTo(0, { immediate: true })
      return
    }

    window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' })
  }, [pathname])

  return null
}