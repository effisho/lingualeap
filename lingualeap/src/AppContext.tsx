import { createContext, useContext } from 'react'
import type { User } from '@supabase/supabase-js'
import type { LanguageId } from './data/lessons'

export type Profile = {
  displayName: string
  avatar: string
  selectedLanguage: LanguageId
  progress: number
  streak: number
  xp: number
  isPremium: boolean
}

export type AppContextValue = {
  user: User | null
  profile: Profile
  notice: string
  setNotice: (notice: string) => void
  updateProfile: (patch: Partial<Profile>) => Promise<void>
  signOut: () => Promise<void>
  dailyLessonCount: number
  markLessonComplete: (xp: number) => Promise<void>
  canStartLesson: boolean
}

export const AppContext = createContext<AppContextValue | null>(null)

export function useApp() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useApp must be used inside AppContext.')
  return context
}
