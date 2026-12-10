import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { languages } from '../data/lessons'
import { useApp } from '../AppContext'

export function LanguageCards() {
  const { profile, updateProfile } = useApp()

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {languages.map((language) => (
        <article
          key={language.id}
          className={`group relative overflow-hidden rounded-3xl border bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${profile.selectedLanguage === language.id ? 'border-emerald-400 ring-4 ring-emerald-50' : 'border-slate-200'}`}
        >
          <span className="absolute -right-5 -top-5 h-24 w-24 rounded-full opacity-10" style={{ background: language.accent }} />
          <div className="mb-8 flex items-center justify-between">
            <span className="text-5xl">{language.flag}</span>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">{language.level}</span>
          </div>
          <h3 className="text-xl font-black text-slate-900">{language.name}</h3>
          <p className="mt-1 text-sm text-slate-500">{language.nativeName}</p>
          <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
            <div className="h-full w-1/4 rounded-full" style={{ background: language.accent }} />
          </div>
          <button onClick={() => void updateProfile({ selectedLanguage: language.id })} className="mt-4 flex w-full items-center justify-between text-sm font-bold" style={{ color: language.accent }}>
            <span>{profile.selectedLanguage === language.id ? 'Selected' : 'Choose language'}</span>
            <ArrowRight size={18} className="transition group-hover:translate-x-1" />
          </button>
          <Link to="/learn" className="mt-3 block rounded-xl bg-slate-900 px-4 py-3 text-center text-sm font-bold text-white">Start {language.name}</Link>
        </article>
      ))}
    </div>
  )
}
