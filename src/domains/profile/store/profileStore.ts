import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import type { SectionId } from '@/shared/types'

interface ProfileUIState {
  isAvatarLoaded: boolean
  activeSection: SectionId
  setAvatarLoaded: (loaded: boolean) => void
  setActiveSection: (section: SectionId) => void
}

export const useProfileStore = create<ProfileUIState>()(
  devtools((set) => ({
    isAvatarLoaded: false,
    activeSection: 'hero',
    setAvatarLoaded: (loaded) => set({ isAvatarLoaded: loaded }),
    setActiveSection: (section) => set({ activeSection: section }),
  }))
)
