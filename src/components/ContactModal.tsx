import { useEffect, useRef } from 'react'
import { useContactModalStore } from '../store/useContactModalStore'

/**
 * Модалка «Это портфолио-проект»: объясняет, что контакты на сайте демонстрационные.
 * Открывается при клике на любую mailto:/tel: ссылку (см. хук useContactLinks).
 */
export default function ContactModal() {
  const open = useContactModalStore((s) => s.open)
  const closeModal = useContactModalStore((s) => s.closeModal)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  // Закрытие по Esc
  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeModal()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, closeModal])

  // Блокировка прокрутки страницы, пока модалка открыта.
  // Компенсируем исчезнувший скроллбар padding-right'ом, чтобы контент не «дёргался».
  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    const previousPaddingRight = document.body.style.paddingRight
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
      document.body.style.paddingRight = previousPaddingRight
    }
  }, [open])

  // Фокус на кнопке закрытия при открытии (возврат на триггер делает стор)
  useEffect(() => {
    if (open) closeButtonRef.current?.focus()
  }, [open])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Затемнённый бэкдроп: клик по нему закрывает модалку */}
      <div
        className="animate-overlay-in motion-reduce:animate-none absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={closeModal}
        aria-hidden
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
        className="animate-modal-in motion-reduce:animate-none relative w-full max-w-md rounded-2xl border border-border bg-surface p-6 shadow-2xl sm:p-8"
      >
        <h2 id="contact-modal-title" className="font-display text-xl font-bold">
          Это портфолио-проект
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Nexus Agency — демонстрационный сайт для портфолио. Указанные контакты не настоящие и
          приведены только для оформления.
        </p>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={closeModal}
          className="mt-6 w-full rounded-xl bg-gradient-to-r from-fuchsia-500 to-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
        >
          Понятно
        </button>
      </div>
    </div>
  )
}