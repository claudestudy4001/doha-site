import { useEffect } from 'react'
import { useThemeStore } from '@/shared/store/themeStore'

export function useTheme() {
  const { colorMode, toggleColorMode } = useThemeStore()

  useEffect(() => {
    const htmlElement = document.documentElement
    if (colorMode === 'dark') {
      htmlElement.classList.add('dark')
    } else {
      htmlElement.classList.remove('dark')
    }
  }, [colorMode])

  return { colorMode, toggleColorMode }
}
