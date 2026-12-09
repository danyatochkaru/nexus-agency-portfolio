import { create } from 'zustand'

export const CATEGORIES = ['Все', 'Брендинг', 'Веб-дизайн', 'Motion', 'Контент'] as const

export type Category = (typeof CATEGORIES)[number]

type WorkState = {
  category: Category
  setCategory: (category: Category) => void
}

export const useWorkStore = create<WorkState>()((set) => ({
  category: 'Все',
  setCategory: (category) => set({ category }),
}))
