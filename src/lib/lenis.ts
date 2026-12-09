import type Lenis from 'lenis'

/**
 * Общий экземпляр Lenis. Создаёт компонент SmoothScroll (см. Layout).
 * Нужен остальным местам (ScrollToTop и т.п.), чтобы программно
 * скроллить через Lenis, а не через нативный window.scrollTo.
 */
let instance: Lenis | null = null

export function setLenis(next: Lenis | null) {
  instance = next
}

export function getLenis() {
  return instance
}