import { useState } from 'react'
import BackButton from './ui/BackButton'
import { riskQuestions, getRiskLevel } from '../data/mockData'

export default function CekRisiko({ onBack }) {
  const [answers, setAnswers] = useState({})
  const [showResult, setShowResult] = useState(false)

  const allAnswered = riskQuestions.every((q) => answers[q.id] !== undefined)
  const totalScore = Object.values(answers).reduce((sum, s) => sum + s, 0)
  const maxScore = riskQuestions.length * 4
  const percentage = Math.round((totalScore / maxScore) * 100)
  const result = getRiskLevel(totalScore)

  function handleSelect(questionId, score) {
    setAnswers((prev) => ({ ...prev, [questionId]: score }))
    setShowResult(false)
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (allAnswered) setShowResult(true)
  }

  function handleReset() {
    setAnswers({})
    setShowResult(false)
  }

  return (
    <div>
      <BackButton onClick={onBack} />

      <div className="mb-5">
        <h2 className="text-xl font-bold text-slate-900">Cek Risiko</h2>
        <p className="mt-1 text-sm text-slate-500">
          Jawab {riskQuestions.length} pertanyaan untuk mengetahui tingkat risiko di area Anda.
        </p>
      </div>

      {!showResult ? (
        <form onSubmit={handleSubmit} className="space-y-5">
          {riskQuestions.map((q, index) => (
            <fieldset key={q.id} className="card-surface">
              <legend className="mb-3 text-sm font-semibold text-slate-800">
                <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-eco-100 text-xs font-bold text-eco-700">
                  {index + 1}
                </span>
                {q.question}
              </legend>
              <div className="space-y-2">
                {q.options.map((opt) => {
                  const selected = answers[q.id] === opt.score
                  return (
                    <label
                      key={opt.label}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition ${
                        selected
                          ? 'border-eco-400 bg-eco-50 text-eco-800 ring-1 ring-eco-400'
                          : 'border-slate-100 hover:border-eco-200 hover:bg-slate-50'
                      }`}
                    >
                      <input
                        type="radio"
                        name={`q-${q.id}`}
                        value={opt.score}
                        checked={selected}
                        onChange={() => handleSelect(q.id, opt.score)}
                        className="h-4 w-4 accent-eco-600"
                      />
                      {opt.label}
                    </label>
                  )
                })}
              </div>
            </fieldset>
          ))}

          <button type="submit" disabled={!allAnswered} className="btn-primary w-full">
            Hitung Skor Risiko
          </button>
        </form>
      ) : (
        <div className="space-y-4">
          <div className="card-surface text-center">
            <p className="text-sm font-medium text-slate-500">Skor Risiko Anda</p>
            <p className="my-2 text-5xl font-bold text-slate-900">{percentage}</p>
            <span className={`inline-block rounded-full px-4 py-1.5 text-sm font-bold ${result.bg} ${result.color}`}>
              {result.level}
            </span>
            <div className="mx-auto mt-4 h-3 max-w-xs overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full transition-all duration-700 ${result.bar}`}
                style={{ width: `${percentage}%` }}
              />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">{result.description}</p>
          </div>

          <div className="card-surface">
            <h3 className="mb-3 flex items-center gap-2 font-semibold text-slate-900">
              <span className="text-lg">💡</span> Saran Pencegahan
            </h3>
            <ul className="space-y-2">
              {result.suggestions.map((s) => (
                <li key={s} className="flex items-start gap-2 text-sm text-slate-600">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-eco-500" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex gap-3">
            <button type="button" onClick={handleReset} className="btn-secondary flex-1">
              Ulangi Tes
            </button>
            <button type="button" onClick={onBack} className="btn-primary flex-1">
              Kembali ke Menu
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
