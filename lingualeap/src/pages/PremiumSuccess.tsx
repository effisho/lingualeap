import { Check, Crown } from 'lucide-react'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../AppContext'

export function PremiumSuccess() {
  const { updateProfile, profile } = useApp()

  useEffect(() => {
    if (!profile.isPremium) void updateProfile({ isPremium: true })
  }, [profile.isPremium, updateProfile])

  return (
    <section className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
      <div className="relative mx-auto grid h-28 w-28 place-items-center rounded-[2rem] bg-amber-100 text-amber-700">
        <Crown size={55} />
        <span className="absolute -right-8 -top-5 text-3xl">🎉</span>
        <span className="absolute -left-8 bottom-0 text-3xl">✨</span>
      </div>
      <p className="mt-7 text-sm font-black uppercase tracking-widest text-emerald-600">Payment successful</p>
      <h1 className="mt-3 text-4xl font-black">Welcome to Premium!</h1>
      <p className="mt-4 text-lg text-slate-600">Unlimited lessons, unlimited AI tutor messages, no ads, and offline learning are now yours.</p>
      <div className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-emerald-50 px-5 py-3 font-bold text-emerald-800"><Check /> Premium is active</div>
      <Link to="/learn" className="mt-8 flex items-center justify-center rounded-2xl bg-emerald-600 px-6 py-4 font-black text-white">Start your first Premium lesson</Link>
    </section>
  )
}
