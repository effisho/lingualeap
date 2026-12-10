import { Link, NavLink } from 'react-router-dom'
import { Crown, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useApp } from '../AppContext'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { profile } = useApp()

  const links = [
    ['/', 'Home'],
    ['/learn', 'Learn'],
    ['/quiz', 'Quiz'],
    ['/ai-tutor', 'AI Tutor'],
    ['/profile', 'Profile'],
    ['/about', 'About'],
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2 font-black tracking-tight text-slate-900" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-500 text-xl text-white shadow-lg shadow-emerald-200">L</span>
          <span>Lingua<span className="text-emerald-600">Leap</span></span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} className={({ isActive }) => `rounded-xl px-3 py-2 text-sm font-semibold transition ${isActive ? 'bg-emerald-50 text-emerald-700' : 'text-slate-600 hover:bg-slate-100'}`}>
              {label}
            </NavLink>
          ))}
          <Link to="/premium" className="ml-2 inline-flex items-center gap-1 rounded-xl bg-amber-100 px-3 py-2 text-sm font-bold text-amber-800">
            <Crown size={16} /> Premium
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          {profile.isPremium && <span className="hidden rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800 sm:block">👑 Premium</span>}
          <button className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-slate-100 bg-white px-4 py-3 md:hidden" aria-label="Mobile navigation">
          <div className="grid gap-1">
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} onClick={() => setOpen(false)} className={({ isActive }) => `rounded-xl px-4 py-3 font-semibold ${isActive ? 'bg-emerald-50 text-emerald-700' : 'text-slate-700'}`}>
                {label}
              </NavLink>
            ))}
            <Link to="/premium" onClick={() => setOpen(false)} className="mt-2 rounded-xl bg-amber-100 px-4 py-3 font-bold text-amber-800">👑 Premium</Link>
          </div>
        </nav>
      )}
    </header>
  )
}
