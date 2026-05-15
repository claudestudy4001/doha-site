import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { devtools } from 'zustand/middleware'

interface ThemeState {
  colorMode: 'light' | 'dark'
  toggleColorMode: () => void
}

export const useThemeStore = create<ThemeState>()(
  devtools(
    persist(
      (set) => ({
        colorMode: 'dark',
        toggleColorMode: () =>
          set((state) => ({
            colorMode: state.colorMode === 'light' ? 'dark' : 'light',
          })),
      }),
      {
        name: 'doha-theme',
        onRehydrateStorage: () => {
          return (state) => {
            if (state) {
              const htmlElement = document.documentElement
              if (state.colorMode === 'dark') {
                htmlElement.classList.add('dark')
              } else {
                htmlElement.classList.remove('dark')
              }
            }
          }
        },
      }
    )
  )
)
