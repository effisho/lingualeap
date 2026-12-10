import { useCallback, useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import type { User } from '@supabase/supabase-js'
import { AppContext, type Profile as AppProfile } from './AppContext'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Learn } from './pages/Learn'
import { Quiz } from './pages/Quiz'
import { AiTutor } from './pages/AiTutor'
import { Profile } from './pages/Profile'
import { Premium } from './pages/Premium'
import { PremiumSuccess } from './pages/PremiumSuccess'
import { About } from './pages/About'
import { Auth } from './pages/Auth'
import { supabase } from './lib/supabase'

const defaultProfile: AppProfile = {
  displayName: 'Language Learner',
  avatar: 'L',
  selectedLanguage: 'spanish',
  progress: 0,
  streak: 0,
  xp: 0,
  isPremium: false,
}

function readProfile(): AppProfile {
  try {
    const saved = localStorage.getItem('lingualeap-profile')
    return saved ? { ...defaultProfile, ...JSON.parse(saved) } : defaultProfile
  } catch {
    return defaultProfile
  }
}

function App() {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<AppProfile>(readProfile)
  const [notice, setNotice] = useState('')
  const [dailyLessonCount, setDailyLessonCount] = useState(() => Number(localStorage.getItem('lingualeap-daily-lessons') ?? 0))

  useEffect(() => {
    localStorage.setItem('lingualeap-profile', JSON.stringify(profile))
  }, [profile])

  useEffect(() => {
    if (!supabase) return
    void supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null))
    const { data } = supabase.auth.onAuthStateChange((_event, session) => setUser(session?.user ?? null))
    return () => data.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!supabase || !user) return
    void supabase.from('profiles').select('*').eq('id', user.id).maybeSingle().then(({ data }) => {
      if (data) {
        setProfile({
          displayName: data.display_name,
          avatar: data.avatar,
          selectedLanguage: data.selected_language,
          progress: data.progress,
          streak: data.streak,
          xp: data.xp,
          isPremium: data.is_premium,
        })
      }
    })
  }, [user])

  const updateProfile = useCallback(async (patch: Partial<AppProfile>) => {
    setProfile((current) => ({ ...current, ...patch }))
    if (!supabase || !user) return
    const next = { ...profile, ...patch }
    const { error } = await supabase.from('profiles').upsert({
      id: user.id,
      display_name: next.displayName,
      avatar: next.avatar,
      selected_language: next.selectedLanguage,
      progress: next.progress,
      streak: next.streak,
      xp: next.xp,
      is_premium: next.isPremium,
      updated_at: new Date().toISOString(),
    })
    if (error) setNotice(error.message)
  }, [profile, user])

  const signOut = async () => {
    if (!supabase) return
    const { error } = await supabase.auth.signOut()
    if (error) setNotice(error.message)
  }

  const markLessonComplete = async (xp: number) => {
    const nextCount = dailyLessonCount + 1
    setDailyLessonCount(nextCount)
    localStorage.setItem('lingualeap-daily-lessons', String(nextCount))
    await updateProfile({
      progress: profile.progress + 1,
      streak: profile.streak + 1,
      xp: profile.xp + xp,
    })
  }

  const canStartLesson = profile.isPremium || dailyLessonCount < 1

  return (
    <BrowserRouter>
      <AppContext.Provider value={{ user, profile, notice, setNotice, updateProfile, signOut, dailyLessonCount, markLessonComplete, canStartLesson }}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="learn" element={<Learn />} />
            <Route path="quiz" element={<Quiz />} />
            <Route path="ai-tutor" element={<AiTutor />} />
            <Route path="profile" element={<Profile />} />
            <Route path="premium" element={<Premium />} />
            <Route path="premium-success" element={<PremiumSuccess />} />
            <Route path="about" element={<About />} />
            <Route path="auth" element={<Auth />} />
          </Route>
        </Routes>
        {notice && (
          <div role="status" className="fixed bottom-5 left-1/2 z-[100] -translate-x-1/2 rounded-2xl bg-slate-900 px-5 py-3 text-sm font-bold text-white shadow-xl">
            {notice}
            <button onClick={() => setNotice('')} className="ml-4 text-slate-300">×</button>
          </div>
        )}
      </AppContext.Provider>
    </BrowserRouter>
  )
}

export default App
