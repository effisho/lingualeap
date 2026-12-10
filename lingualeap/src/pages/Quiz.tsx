import { ArrowRight, Check, RotateCcw, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../AppContext'
import { getLanguage } from '../data/lessons'

type QuizQuestion = {
  prompt: string
  answer: string
  options: string[]
  explanation: string
}

export function Quiz() {
  const { profile, markLessonComplete } = useApp()
  const language = getLanguage(profile.selectedLanguage)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [answered, setAnswered] = useState(false)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const questions = useMemo<QuizQuestion[]>(() => {
    const pool = language.words.slice(0, 10)
    return pool.map((word, index) => {
      const wrong = language.words.filter((item) => item.translation !== word.translation)
        .sort((a, b) => ((a.word.charCodeAt(0) + index) % 7) - ((b.word.charCodeAt(0) + index) % 7))
        .slice(0, 3)
        .map((item) => item.translation)
      return {
        prompt: `What does “${word.word}” mean?`,
        answer: word.translation,
        options: [...wrong, word.translation].sort((a, b) => (a + word.word).localeCompare(b + word.word)),
        explanation: `“${word.word}” means “${word.translation}”. Example: ${word.example}`,
      }
    })
  }, [language])

  const question = questions[questionIndex]

  function answer(option: string) {
    if (answered) return
    setSelected(option)
    setAnswered(true)
    if (option === question.answer) setScore(score + 1)
  }

  async function next() {
    if (questionIndex === questions.length - 1) {
      setFinished(true)
      await markLessonComplete(score + (selected === question.answer ? 1 : 0))
      return
    }
    setQuestionIndex(questionIndex + 1)
    setSelected(null)
    setAnswered(false)
  }

  if (finished) {
    const finalScore = score
    return (
      <section className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
        <div className="mx-auto grid h-24 w-24 place-items-center rounded-[2rem] bg-emerald-100 text-5xl">🎉</div>
        <p className="mt-6 text-sm font-black uppercase tracking-widest text-emerald-600">Quiz complete</p>
        <h1 className="mt-2 text-4xl font-black">You got {finalScore}/10!</h1>
        <p className="mt-3 text-lg text-slate-600">{finalScore >= 8 ? 'Great job! Your vocabulary is growing fast.' : 'Nice effort! Review the words and try again.'}</p>
        <p className="mt-5 inline-flex rounded-2xl bg-violet-100 px-5 py-3 font-black text-violet-700">✨ +{finalScore * 10} XP earned</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button onClick={() => window.location.reload()} className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-300 px-5 py-3 font-bold"><RotateCcw size={18} /> Try again</button>
          <Link to="/learn" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-3 font-black text-white">Next lesson <ArrowRight size={18} /></Link>
        </div>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="mb-5 flex items-center justify-between">
        <span className="font-bold text-slate-600">{language.flag} {language.name} quiz</span>
        <span className="text-sm font-black text-slate-500">{questionIndex + 1} / 10</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-slate-200"><div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${((questionIndex + 1) / 10) * 100}%` }} /></div>
      <article className="mt-6 rounded-[2rem] border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/60 sm:p-8">
        <p className="text-sm font-black uppercase tracking-widest text-emerald-600">Choose the correct meaning</p>
        <h1 className="mt-4 text-3xl font-black sm:text-4xl">{question.prompt}</h1>
        <div className="mt-8 grid gap-3">
          {question.options.map((option, index) => {
            const correct = answered && option === question.answer
            const wrong = answered && option === selected && option !== question.answer
            return (
              <button key={option} onClick={() => answer(option)} disabled={answered} className={`flex items-center gap-3 rounded-2xl border p-4 text-left font-bold transition ${correct ? 'border-emerald-500 bg-emerald-50 text-emerald-800' : wrong ? 'border-red-400 bg-red-50 text-red-800' : 'border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/40'}`}>
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-slate-100 text-sm">{String.fromCharCode(65 + index)}</span>
                <span className="flex-1">{option}</span>
                {correct && <Check className="text-emerald-600" />}
                {wrong && <X className="text-red-600" />}
              </button>
            )
          })}
        </div>
        {answered && (
          <div className={`mt-5 rounded-2xl p-4 ${selected === question.answer ? 'bg-emerald-50 text-emerald-800' : 'bg-orange-50 text-orange-900'}`}>
            <p className="font-black">{selected === question.answer ? 'Correct! 🎉' : 'Not quite — keep going!'}</p>
            <p className="mt-1 text-sm">{question.explanation}</p>
          </div>
        )}
        <button disabled={!answered} onClick={() => void next()} className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 py-4 font-black text-white disabled:cursor-not-allowed disabled:opacity-40">
          {questionIndex === 9 ? 'See my score' : 'Next question'} <ArrowRight size={18} />
        </button>
      </article>
    </section>
  )
}
