import { Check, Crown, Infinity as InfinityIcon, WifiOff } from 'lucide-react'
import { useState } from 'react'
import { useApp } from '../AppContext'
import { openPremiumCheckout } from '../lib/stripe'

export function Premium() {
  const { profile, setNotice } = useApp()
  const [loading, setLoading] = useState(false)

  function checkout() {
    setLoading(true)
    try {
      openPremiumCheckout()
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Stripe checkout is unavailable.')
      setLoading(false)
    }
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-2 text-sm font-black text-amber-800"><Crown size={18} /> LinguaLeap Premium</span>
        <h1 className="mt-5 text-4xl font-black sm:text-5xl">Learn without limits.</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">Choose the plan that fits your journey. Premium unlocks every lesson, every tutor message, and offline learning.</p>
      </div>
      <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-2">
        <article className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-black uppercase tracking-widest text-slate-500">Free</p>
          <p className="mt-4 text-5xl font-black">$0</p>
          <p className="mt-2 text-slate-500">Start your language journey</p>
          <ul className="mt-6 grid gap-4 text-sm font-bold text-slate-700">
            <li className="flex gap-3"><Check className="text-emerald-500" /> 1 lesson per day</li>
            <li className="flex gap-3"><Check className="text-emerald-500" /> 5 AI tutor messages per day</li>
            <li className="flex gap-3"><Check className="text-emerald-500" /> Beginner vocabulary</li>
          </ul>
          <button disabled className="mt-8 w-full rounded-2xl bg-slate-100 px-5 py-4 font-black text-slate-500">Current plan</button>
        </article>

        <article className="relative rounded-[2rem] border-2 border-emerald-500 bg-emerald-50 p-6 shadow-xl shadow-emerald-100">
          <span className="absolute -top-3 right-6 rounded-full bg-emerald-600 px-4 py-2 text-xs font-black text-white">MOST POPULAR</span>
          <p className="text-sm font-black uppercase tracking-widest text-emerald-700">Premium</p>
          <p className="mt-4 text-5xl font-black">$6.99<span className="text-lg text-slate-500">/month</span></p>
          <p className="mt-2 text-slate-600">Unlimited learning, every day</p>
          <ul className="mt-6 grid gap-4 text-sm font-bold text-slate-700">
            <li className="flex gap-3"><InfinityIcon className="text-emerald-600" /> Unlimited lessons</li>
            <li className="flex gap-3"><SparkleIcon /> Unlimited AI tutor</li>
            <li className="flex gap-3"><WifiOff className="text-emerald-600" /> Offline mode</li>
            <li className="flex gap-3"><Check className="text-emerald-600" /> No ads</li>
          </ul>
          <button onClick={checkout} disabled={loading || profile.isPremium} className="mt-8 w-full rounded-2xl bg-emerald-600 px-5 py-4 font-black text-white shadow-lg shadow-emerald-200 disabled:opacity-60">
            {profile.isPremium ? 'You’re Premium 👑' : loading ? 'Opening checkout…' : 'Upgrade to Premium · $6.99/month'}
          </button>
          <p className="mt-3 text-center text-xs text-slate-500">Secure recurring checkout powered by Stripe</p>
        </article>
      </div>
    </section>
  )
}

function SparkleIcon() {
  return <span className="text-emerald-600">✨</span>
}
