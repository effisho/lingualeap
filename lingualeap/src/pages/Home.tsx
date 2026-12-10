import { ArrowRight, Flame, Sparkles, Target } from 'lucide-react'
import { Link } from 'react-router-dom'
import { LanguageCards } from '../components/LanguageCards'
import { useApp } from '../AppContext'
import { getLanguage } from '../data/lessons'

export function Home() {
  const { profile } = useApp()
  const language = getLanguage(profile.selectedLanguage)

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-700 via-emerald-600 to-teal-500 text-white">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10" />
        <div className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-lime-300/10" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-bold">✨ Learn a language in ten minutes a day</span>
            <h1 className="mt-6 max-w-2xl text-4xl font-black leading-tight sm:text-5xl md:text-6xl">Small daily steps. <span className="text-lime-300">Big language leaps.</span></h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-emerald-50">Build real vocabulary with friendly lessons, quick quizzes, and an AI tutor that helps you speak with confidence.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/learn" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-4 font-black text-emerald-700 shadow-xl transition hover:-translate-y-1">Start learning <ArrowRight size={20} /></Link>
              <Link to="/about" className="inline-flex items-center justify-center rounded-2xl border border-white/30 bg-white/10 px-6 py-4 font-bold">How it works</Link>
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/20 bg-white/10 p-6 backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-emerald-100">Today’s language</p>
                <p className="mt-1 text-2xl font-black">{language.flag} {language.name}</p>
              </div>
              <span className="rounded-2xl bg-white/15 px-4 py-2 font-bold">{language.level}</span>
            </div>
            <div className="mt-6 rounded-3xl bg-white p-5 text-slate-900">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-500">Daily goal</span>
                <Target size={22} className="text-emerald-500" />
              </div>
              <p className="mt-3 text-3xl font-black">{profile.progress} / 20 words</p>
              <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-emerald-500" style={{ width: `${Math.min(profile.progress * 5, 100)}%` }} /></div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-orange-50 p-4"><Flame className="text-orange-500" /><p className="mt-2 text-2xl font-black">{profile.streak}</p><p className="text-xs font-bold text-slate-500">day streak</p></div>
                <div className="rounded-2xl bg-violet-50 p-4"><Sparkles className="text-violet-500" /><p className="mt-2 text-2xl font-black">{profile.xp}</p><p className="text-xs font-bold text-slate-500">total XP</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-8">
          <p className="text-sm font-black uppercase tracking-widest text-emerald-600">Choose your path</p>
          <h2 className="mt-2 text-3xl font-black text-slate-900">Which language will you leap into?</h2>
          <p className="mt-3 text-slate-600">Six beginner-friendly languages, with real vocabulary and practical examples.</p>
        </div>
        <LanguageCards />
      </section>
    </div>
  )
}
