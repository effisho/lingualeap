import { LogIn, UserPlus } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export function Auth() {
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  async function submit(event: FormEvent) {
    event.preventDefault()
    setError('')
    if (!supabase) {
      setError('Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to enable authentication.')
      return
    }
    setLoading(true)
    try {
      const result = mode === 'login'
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password })
      if (result.error) throw result.error
      navigate('/profile')
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Authentication failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="mx-auto grid max-w-5xl gap-8 px-4 py-14 sm:px-6 md:grid-cols-2">
      <div className="rounded-[2rem] bg-gradient-to-br from-emerald-600 to-teal-500 p-8 text-white">
        <p className="text-sm font-black uppercase tracking-widest text-emerald-100">Welcome to LinguaLeap</p>
        <h1 className="mt-4 text-4xl font-black">Your progress deserves a home.</h1>
        <p className="mt-4 text-lg leading-8 text-emerald-50">Save your streak, XP, selected language, and Premium status with a free account.</p>
        <Link to="/learn" className="mt-8 inline-flex rounded-2xl bg-white px-5 py-3 font-black text-emerald-700">Continue as guest</Link>
      </div>
      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-8">
        <div className="grid grid-cols-2 rounded-2xl bg-slate-100 p-1">
          <button onClick={() => setMode('login')} className={`rounded-xl px-4 py-3 font-bold ${mode === 'login' ? 'bg-white shadow-sm' : 'text-slate-500'}`}>Log in</button>
          <button onClick={() => setMode('signup')} className={`rounded-xl px-4 py-3 font-bold ${mode === 'signup' ? 'bg-white shadow-sm' : 'text-slate-500'}`}>Sign up</button>
        </div>
        <form onSubmit={submit} className="mt-7 grid gap-4">
          <label className="grid gap-2 text-sm font-bold text-slate-700">Email<input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} className="rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100" /></label>
          <label className="grid gap-2 text-sm font-bold text-slate-700">Password<input type="password" required minLength={6} value={password} onChange={(event) => setPassword(event.target.value)} className="rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100" /></label>
          {error && <p role="alert" className="rounded-2xl bg-red-50 p-3 text-sm font-bold text-red-700">{error}</p>}
          <button disabled={loading} className="flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-4 font-black text-white disabled:opacity-60">
            {mode === 'login' ? <LogIn size={20} /> : <UserPlus size={20} />}
            {loading ? 'Please wait…' : mode === 'login' ? 'Log in' : 'Create account'}
          </button>
        </form>
      </div>
    </section>
  )
}
