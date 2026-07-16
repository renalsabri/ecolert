import { useState } from "react";
import BackButton from "./ui/BackButton";
import { educationArticles, quizQuestions } from "../data/mockData";

export default function Edukasi({ onBack }) {
  const [step, setStep] = useState("articles");
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [expandedArticleId, setExpandedArticleId] = useState(null); // Tambahan state untuk expand/collapse materi

  const allAnswered = quizQuestions.every((q) => answers[q.id] !== undefined);
  const correctCount = quizQuestions.filter(
    (q) => answers[q.id] === q.correctIndex,
  ).length;
  const passed = correctCount === quizQuestions.length;
  const points = passed ? 100 : correctCount * 50;

  function handleQuizSubmit(e) {
    e.preventDefault();
    if (allAnswered) setShowResult(true);
  }

  function handleReset() {
    setAnswers({});
    setShowResult(false);
    setStep("articles");
  }

  if (showResult) {
    return (
      <div>
        <BackButton onClick={onBack} />

        <div className="card-surface text-center">
          {passed ? (
            <>
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-4xl shadow-lg">
                🏅
              </div>
              <h2 className="text-xl font-bold text-slate-900">Selamat!</h2>
              <p className="mt-2 text-sm text-slate-500">
                Anda lulus kuis dan mendapatkan lencana.
              </p>

              <div className="my-5 inline-block rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 px-6 py-4">
                <p className="text-xs font-medium uppercase tracking-wider text-amber-600">
                  Lencana Diperoleh
                </p>
                <p className="mt-1 text-lg font-bold text-amber-800">
                  Penjaga Lingkungan
                </p>
              </div>

              <div className="flex justify-center gap-6">
                <div className="text-center">
                  <p className="text-3xl font-bold text-eco-600">+{points}</p>
                  <p className="text-xs text-slate-400">Poin</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-amber-500">1</p>
                  <p className="text-xs text-slate-400">Lencana</p>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 text-4xl">
                📚
              </div>
              <h2 className="text-xl font-bold text-slate-900">Belum Lulus</h2>
              <p className="mt-2 text-sm text-slate-500">
                Anda menjawab {correctCount} dari {quizQuestions.length}{" "}
                pertanyaan dengan benar.
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Baca ulang materi dan coba lagi!
              </p>
              <div className="mt-4">
                <p className="text-2xl font-bold text-slate-400">
                  +{points} poin
                </p>
                <p className="text-xs text-slate-400">Poin partisipasi</p>
              </div>
            </>
          )}
        </div>

        <div className="mt-4 flex gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="btn-secondary flex-1"
          >
            Ulangi
          </button>
          <button type="button" onClick={onBack} className="btn-primary flex-1">
            Kembali ke Menu
          </button>
        </div>
      </div>
    );
  }

  if (step === "quiz") {
    return (
      <div>
        <BackButton
          onClick={() => setStep("articles")}
          label="Kembali ke Materi"
        />

        <div className="mb-5">
          <h2 className="text-xl font-bold text-slate-900">Kuis Singkat</h2>
          <p className="mt-1 text-sm text-slate-500">
            Jawab {quizQuestions.length} pertanyaan untuk mendapatkan poin dan
            lencana.
          </p>
        </div>

        <form onSubmit={handleQuizSubmit} className="space-y-5">
          {quizQuestions.map((q, index) => (
            <fieldset key={q.id} className="card-surface">
              <legend className="mb-3 text-sm font-semibold text-slate-800">
                <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-700">
                  {index + 1}
                </span>
                {q.question}
              </legend>
              <div className="space-y-2">
                {q.options.map((opt, optIndex) => {
                  const selected = answers[q.id] === optIndex;
                  return (
                    <label
                      key={opt}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition ${
                        selected
                          ? "border-amber-400 bg-amber-50 text-amber-800 ring-1 ring-amber-400"
                          : "border-slate-100 hover:border-amber-200 hover:bg-slate-50"
                      }`}
                    >
                      <input
                        type="radio"
                        name={`quiz-${q.id}`}
                        checked={selected}
                        onChange={() =>
                          setAnswers((prev) => ({ ...prev, [q.id]: optIndex }))
                        }
                        className="h-4 w-4 accent-amber-500"
                      />
                      {opt}
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ))}

          <button
            type="submit"
            disabled={!allAnswered}
            className="btn-primary w-full"
          >
            Kirim Jawaban
          </button>
        </form>
      </div>
    );
  }

  return (
    <div>
      <BackButton onClick={onBack} />

      <div className="mb-5">
        <h2 className="text-xl font-bold text-slate-900">Edukasi</h2>
        <p className="mt-1 text-sm text-slate-500">
          Pelajari materi di bawah, lalu uji pemahaman Anda dengan kuis singkat.
        </p>
      </div>

      <div className="space-y-3">
        {educationArticles.map((article) => {
          const isExpanded = expandedArticleId === article.id;

          return (
            <article
              key={article.id}
              className="card-surface overflow-hidden p-0 transition-all"
            >
              <div className={`h-2 bg-gradient-to-r ${article.color}`} />

              <div
                className="p-5 cursor-pointer hover:bg-slate-50/50"
                onClick={() =>
                  setExpandedArticleId(isExpanded ? null : article.id)
                }
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-xl shadow-sm">
                    {article.icon}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-slate-900">
                      {article.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-500">
                      {article.summary}
                    </p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-xs font-medium text-slate-400">
                        ⏱ {article.readTime}
                      </span>
                      <span
                        className={`text-xs font-bold transition-colors ${isExpanded ? "text-eco-600" : "text-slate-400"}`}
                      >
                        {isExpanded ? "Tutup ▲" : "Baca Materi ▼"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {isExpanded && (
                <div
                  className="border-t border-slate-100 bg-white p-5 animate-in fade-in slide-in-from-top-2"
                  dangerouslySetInnerHTML={{ __html: article.content }}
                />
              )}
            </article>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => setStep("quiz")}
        className="btn-primary mt-5 w-full"
      >
        Mulai Kuis →
      </button>
    </div>
  );
}
