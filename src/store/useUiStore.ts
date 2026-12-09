import { create } from 'zustand'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'nexus-theme'

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    /* localStorage может быть недоступен */
  }
}

function initialTheme(): Theme {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

type UiState = {
  theme: Theme
  menuOpen: boolean
  toggleTheme: () => void
  toggleMenu: () => void
  closeMenu: () => void
}

export const useUiStore = create<UiState>()((set) => ({
  theme: initialTheme(),
  menuOpen: false,
  toggleTheme: () =>
    set((s) => {
      const theme: Theme = s.theme === 'dark' ? 'light' : 'dark'
      applyTheme(theme)
      return { theme }
    }),
  toggleMenu: () => set((s) => ({ menuOpen: !s.menuOpen })),
  closeMenu: () => set({ menuOpen: false }),
}))
