import { create } from 'zustand'

type ContactFields = {
  name: string
  email: string
  service: string
  message: string
  consent: boolean
}

type Errors = Partial<Record<keyof ContactFields, string>>

type ContactState = ContactFields & {
  errors: Errors
  submitted: boolean
  setField: (field: keyof ContactFields, value: string | boolean) => void
  submit: () => boolean
  reset: () => void
  clearErrors: () => void
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const useContactStore = create<ContactState>()((set, get) => ({
  name: '',
  email: '',
  service: '',
  message: '',
  consent: false,
  errors: {},
  submitted: false,

  setField: (field, value) =>
    set((s) => ({
      [field]: value,
      errors: { ...s.errors, [field]: undefined },
    })),

  submit: () => {
    const { name, email, message } = get()
    const errors: Errors = {}
    if (!name.trim()) errors.name = 'Укажите, как к вам обращаться'
    if (!EMAIL_RE.test(email.trim())) errors.email = 'Похоже, email указан с ошибкой'
    if (message.trim().length < 10)
      errors.message = 'Расскажите о задаче чуть подробнее — хотя бы 10 символов'
    if (!get().consent)
      errors.consent = 'Нужно согласие на обработку персональных данных'

    if (Object.keys(errors).length > 0) {
      set({ errors })
      return false
    }
    set({ submitted: true })
    return true
  },

  reset: () =>
    set({ name: '', email: '', service: '', message: '', consent: false, errors: {}, submitted: false }),

  // Сброс только ошибок: поля формы сохраняются, но устаревшие сообщения
  // о невалидности больше не висят при возвращении на страницу контактов
  clearErrors: () => set({ errors: {} }),
}))
