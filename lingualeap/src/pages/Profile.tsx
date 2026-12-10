import { Crown, Flame, Sparkles, Trophy } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useApp } from '../AppContext'
import { getLanguage } from '../data/lessons'

const week = [
  ['Mon', 42], ['Tue', 68], ['Wed', 48], ['Thu', 84], ['Fri', 72], ['Sat', 92], ['Sun', 58],
]

export function Profile() {
  const { profile, user, signOut } = useApp()
  const language = getLanguage(profile.selectedLanguage)
  const level = Math.floor(profile.xp / 500) + 1

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="grid gap-6 md:grid-cols-[320px_1fr]">
        <aside className="rounded-[2rem] bg-gradient-to-br from-emerald-600 to-teal-500 p-6 text-white shadow-xl">
          <div className="flex items-center justify-between">
            <div className="grid h-20 w-20 place-items-center rounded-3xl bg-white/20 text-3xl font-black">{profile.avatar}</div>
            {profile.isPremium && <span className="rounded-full bg-amber-300 px-3 py-2 text-sm font-black text-amber-950">👑 Premium</span>}
          </div>
          <h1 className="mt-5 text-3xl font-black">{profile.displayName}</h1>
          <p className="mt-1 text-emerald-100">{user?.email ?? 'Guest learner'}</p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white/15 p-4"><Flame /><p className="mt-2 text-2xl font-black">{profile.streak}</p><p className="text-xs font-bold text-emerald-100">day streak</p></div>
            <div className="rounded-2xl bg-white/15 p-4"><Sparkles /><p className="mt-2 text-2xl font-black">{profile.xp}</p><p className="text-xs font-bold text-emerald-100">total XP</p></div>
          </div>
          <div className="mt-4 rounded-2xl bg-white/15 p-4">
            <p className="text-sm font-bold text-emerald-100">Current level</p>
            <p className="mt-1 text-2xl font-black">Level {level}</p>
          </div>
          <div className="mt-6 flex gap-2">
            {!user && <Link to="/auth" className="flex-1 rounded-2xl bg-white px-4 py-3 text-center font-black text-emerald-700">Sign in</Link>}
            {user && <button onClick={() => void signOut()} className="flex-1 rounded-2xl border border-white/30 px-4 py-3 font-bold">Sign out</button>}
          </div>
        </aside>

        <div className="grid gap-6">
          <article className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div><p className="text-sm font-black uppercase tracking-widest text-emerald-600">Weekly activity</p><h2 className="mt-2 text-2xl font-black">Your learning rhythm</h2></div>
              <span className="rounded-full bg-emerald-50 px-3 py-2 text-sm font-bold text-emerald-700">{language.flag} {language.name}</span>
            </div>
            <div className="mt-8 flex h-48 items-end justify-between gap-2">
              {week.map(([day, value]) => (
                <div key={day} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                  <div className="w-full max-w-10 rounded-t-xl bg-emerald-500" style={{ height: `${value}%` }} />
                  <span className="text-xs font-bold text-slate-500">{day}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3"><Trophy className="text-amber-500" /><h2 className="text-2xl font-black">Badges earned</h2></div>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-emerald-50 p-4 text-center"><span className="text-4xl">🌱</span><p className="mt-2 font-black">First Leap</p><p className="text-xs text-slate-500">Complete a lesson</p></div>
              <div className="rounded-2xl bg-orange-50 p-4 text-center"><span className="text-4xl">🔥</span><p className="mt-2 font-black">On Fire</p><p className="text-xs text-slate-500">3-day streak</p></div>
              <div className="rounded-2xl bg-violet-50 p-4 text-center"><span className="text-4xl">🧠</span><p className="mt-2 font-black">Word Wizard</p><p className="text-xs text-slate-500">Earn 100 XP</p></div>
            </div>
            {!profile.isPremium && <Link to="/premium" className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-amber-100 px-5 py-3 font-black text-amber-900"><Crown size={18} /> Unlock the Premium badge</Link>}
          </article>
        </div>
      </div>
    </section>
  )
}
