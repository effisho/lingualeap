import { ArrowUp, Bot, LockKeyhole, Sparkles } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../AppContext'
import { getLanguage } from '../data/lessons'
import { getAiTutorResponse, type TutorMessage } from '../lib/ai'

type ChatMessage = TutorMessage & { id: number }

const suggestions = [
  'Introduce yourself',
  'Order food at a restaurant',
  'Ask for directions',
]

export function AiTutor() {
  const { profile, setNotice } = useApp()
  const language = getLanguage(profile.selectedLanguage)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 1, role: 'assistant', content: `Hi! I’m your friendly ${language.name} tutor. Tell me what you want to practice today.` },
  ])
  const [loading, setLoading] = useState(false)
  const [dailyMessages, setDailyMessages] = useState(() => Number(localStorage.getItem('lingualeap-ai-messages') ?? 0))

  const remaining = useMemo(() => profile.isPremium ? Infinity : Math.max(5 - dailyMessages, 0), [profile.isPremium, dailyMessages])

  async function send(text = input) {
    const cleanText = text.trim()
    if (!cleanText || loading || remaining === 0) return
    const nextCount = dailyMessages + 1
    setDailyMessages(nextCount)
    localStorage.setItem('lingualeap-ai-messages', String(nextCount))
    setInput('')
    setMessages((current) => [...current, { id: Date.now(), role: 'user', content: cleanText }])
    setLoading(true)
    try {
      const response = await getAiTutorResponse(
        [...messages.filter((item) => item.id !== 1), { role: 'user', content: cleanText }],
        language.name,
      )
      setMessages((current) => [...current, { id: Date.now() + 1, role: 'assistant', content: response }])
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'The AI tutor could not respond.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-black uppercase tracking-widest text-emerald-600">Friendly AI practice</p>
          <h1 className="mt-2 text-3xl font-black">{language.flag} {language.name} Tutor</h1>
        </div>
        <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-600">{profile.isPremium ? 'Unlimited messages' : `${remaining} free messages left`}</span>
      </div>

      <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl shadow-slate-200/60">
        <div className="flex items-center gap-3 border-b border-slate-100 bg-emerald-50 px-5 py-4">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-600 text-white"><Bot size={24} /></div>
          <div><p className="font-black text-slate-900">LinguaLeap Tutor</p><p className="text-xs font-bold text-emerald-700">● Online · Friendly & encouraging</p></div>
        </div>
        <div className="h-[55vh] min-h-[420px] overflow-y-auto bg-slate-50 px-4 py-5 sm:px-6">
          <div className="grid gap-3">
            {messages.map((message) => (
              <div key={message.id} className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${message.role === 'user' ? 'ml-auto bg-emerald-600 text-white' : 'bg-white text-slate-800 shadow-sm'}`}>
                {message.content}
              </div>
            ))}
            {loading && <div className="w-fit rounded-2xl bg-white px-4 py-3 text-sm text-slate-500 shadow-sm">Tutor is typing…</div>}
          </div>
        </div>
        {remaining === 0 && !profile.isPremium ? (
          <div className="border-t border-amber-100 bg-amber-50 p-5 text-center">
            <LockKeyhole className="mx-auto text-amber-700" />
            <p className="mt-2 font-black text-amber-900">You’ve used today’s 5 free tutor messages.</p>
            <Link to="/premium" className="mt-3 inline-flex rounded-xl bg-amber-600 px-5 py-3 font-bold text-white">Unlock unlimited tutor</Link>
          </div>
        ) : (
          <div className="border-t border-slate-100 p-4">
            <div className="mb-3 flex flex-wrap gap-2">
              {suggestions.map((suggestion) => (
                <button key={suggestion} onClick={() => void send(suggestion)} className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800">{suggestion}</button>
              ))}
            </div>
            <form onSubmit={(event) => { event.preventDefault(); void send() }} className="flex gap-2">
              <input value={input} onChange={(event) => setInput(event.target.value)} placeholder={`Write a sentence in ${language.name}…`} className="min-w-0 flex-1 rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100" />
              <button disabled={!input.trim() || loading} aria-label="Send message" className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-600 text-white disabled:opacity-40"><ArrowUp size={22} /></button>
            </form>
          </div>
        )}
      </div>
      <p className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-500"><Sparkles size={14} /> The tutor gently corrects grammar and suggests a better sentence.</p>
    </section>
  )
}
