import { create } from 'zustand'

type ContactModalState = {
  open: boolean
  /** Элемент, который открыл модалку — для возврата фокуса при закрытии */
  trigger: HTMLElement | null
  openModal: (trigger: HTMLElement | null) => void
  closeModal: () => void
}

export const useContactModalStore = create<ContactModalState>()((set, get) => ({
  open: false,
  trigger: null,
  openModal: (trigger) => set({ open: true, trigger }),
  closeModal: () => {
    // Возвращаем фокус на ссылку, которая открыла модалку
    get().trigger?.focus()
    set({ open: false, trigger: null })
  },
}))