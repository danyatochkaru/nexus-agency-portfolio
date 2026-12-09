import { useEffect } from 'react'
import { useContactModalStore } from '../store/useContactModalStore'

const CONTACT_HREF = /^(mailto:|tel:)/i

/**
 * Перехватывает клики по всем mailto:/tel: ссылкам на сайте:
 * вместо перехода по ссылке открывает модальное окно с предупреждением.
 * Подключается один раз в Layout и действует на весь документ.
 */
export function useContactLinks() {
  const openModal = useContactModalStore((s) => s.openModal)

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      // Перехватываем только основной клик — ctrl/middle-click работают по умолчанию
      if (event.button !== 0) return

      const anchor = (event.target as Element | null)?.closest?.('a')
      const href = anchor?.getAttribute('href')
      if (!anchor || !href || !CONTACT_HREF.test(href)) return

      event.preventDefault()
      openModal(anchor)
    }

    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [openModal])
}