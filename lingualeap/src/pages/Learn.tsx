import { ArrowLeft, ArrowRight, LockKeyhole, Volume2 } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../AppContext'
import { getLanguage } from '../data/lessons'

export function Learn() {
  const { profile, canStartLesson } = useApp()
  const language = getLanguage(profile.selectedLanguage)
  const [index, setIndex] = useState(0)
  const navigate = useNavigate()
  const word = language.words[index]

  function speak() {
    if (!('speechSynthesis' in window)) return
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(new SpeechSynthesisUtterance(word.word))
  }

  if (!canStartLesson) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
        <div className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-amber-100 text-amber-700"><LockKeyhole size={34} /></div>
        <h1 className="mt-6 text-3xl font-black">Your free lesson for today is complete</h1>
        <p className="mt-3 text-slate-600">Free users can enjoy one lesson per day. Upgrade for unlimited lessons and AI tutor messages.</p>
        <Link to="/premium" className="mt-6 inline-flex rounded-2xl bg-emerald-600 px-6 py-3 font-black text-white">Upgrade to Premium</Link>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <Link to="/" className="inline-flex items-center gap-2 font-bold text-slate-600"><ArrowLeft size={18} /> Languages</Link>
        <span className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-bold text-emerald-700">{language.flag} {language.name} · Level 1</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-slate-200"><div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${((index + 1) / 20) * 100}%` }} /></div>
      <p className="mt-3 text-center text-sm font-bold text-slate-500">Word {index + 1} of 20 · {word.category}</p>

      <article className="mt-6 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-10">
        <div className="text-center">
          <p className="text-sm font-black uppercase tracking-widest text-emerald-600">{word.category}</p>
          <h1 className="mt-4 text-5xl font-black text-slate-900 sm:text-6xl">{word.word}</h1>
          <p className="mt-3 text-xl text-slate-500">{word.pronunciation}</p>
          <button onClick={speak} className="mx-auto mt-5 inline-flex items-center gap-2 rounded-2xl bg-slate-100 px-5 py-3 font-bold text-slate-700 hover:bg-slate-200"><Volume2 size={20} /> Pronounce</button>
        </div>
        <div className="mt-8 rounded-3xl bg-emerald-50 p-5 text-center">
          <p className="text-sm font-bold text-emerald-700">Translation</p>
          <p className="mt-2 text-2xl font-black text-slate-900">{word.translation}</p>
        </div>
        <div className="mt-5 rounded-3xl bg-slate-50 p-5">
          <p className="font-bold text-slate-900">“{word.example}”</p>
          <p className="mt-2 text-sm text-slate-500">{word.exampleTranslation}</p>
        </div>
      </article>

      <div className="mt-6 flex items-center justify-between gap-3">
        <button disabled={index === 0} onClick={() => setIndex(index - 1)} className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white px-5 py-3 font-bold disabled:opacity-40"><ArrowLeft size={18} /> Previous</button>
        {index === 9 ? (
          <button onClick={() => navigate('/quiz')} className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-5 py-3 font-black text-white">Start 10-question quiz <ArrowRight size={18} /></button>
        ) : (
          <button onClick={() => setIndex(Math.min(index + 1, 19))} className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 font-black text-white">Next word <ArrowRight size={18} /></button>
        )}
      </div>
    </section>
  )
}
