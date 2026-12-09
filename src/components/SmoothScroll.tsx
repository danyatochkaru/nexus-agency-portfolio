import { useEffect } from 'react'
import Lenis from 'lenis'
import { useContactModalStore } from '../store/useContactModalStore'
import { setLenis, getLenis } from '../lib/lenis'

/**
 * Плавный скролл на весь сайт (Lenis).
 *
 * — Запускается rAF-цикл, прогоняющий анимацию скролла.
 * — Уважает prefers-reduced-motion: Lenis не создаётся, скролл остаётся
 *   нативным (см. ScrollToTop).
 * — Останавливает скролл, пока открыта ContactModal (она блокирует body).
 */
export default function SmoothScroll() {
  const modalOpen = useContactModalStore((s) => s.open)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    setLenis(lenis)

    let rafId: number
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      if (getLenis() === lenis) setLenis(null)
    }
  }, [])

  // Под модалкой страница не скроллится — глушим и колесо Lenis,
  // чтобы прокрутка не «уезжала» за затемнённым бэкдропом.
  useEffect(() => {
    const lenis = getLenis()
    if (!lenis) return
    if (modalOpen) lenis.stop()
    else lenis.start()
  }, [modalOpen])

  return null
}