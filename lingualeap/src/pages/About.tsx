import { BrainCircuit, Clock3, MessageCircleHeart, ShieldCheck } from 'lucide-react'

export function About() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <div className="text-center">
        <p className="text-sm font-black uppercase tracking-widest text-emerald-600">About LinguaLeap</p>
        <h1 className="mt-3 text-4xl font-black sm:text-5xl">A friendly path to a new language.</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">LinguaLeap was built by Afoh Ephesians N to make language learning joyful, practical, and possible in just ten minutes a day.</p>
      </div>
      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {[
          [Clock3, 'Ten minutes a day', 'Short lessons fit real life and build a lasting habit.'],
          [BrainCircuit, 'Real vocabulary', 'Learn useful words in greetings, family, food, and travel.'],
          [MessageCircleHeart, 'Friendly AI tutor', 'Practice sentences and receive gentle grammar corrections.'],
          [ShieldCheck, 'Progress that stays', 'Supabase saves your profile, streak, XP, and Premium status.'],
        ].map(([Icon, title, text]) => (
          <article key={String(title)} className="rounded-[2rem] border border-slate-200 bg-white p-6">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-100 text-emerald-700"><Icon size={24} /></div>
            <h2 className="mt-4 text-xl font-black">{title as string}</h2>
            <p className="mt-2 leading-7 text-slate-600">{text as string}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
