import Button from './Button.jsx'
import ProgressBar from './ProgressBar.jsx'
import { recommendationFor } from '../data/quizQuestions.js'

export default function QuizResult({ category, correct, total, onRetry, onChangeCategory }) {
  const percent = total ? Math.round((correct / total) * 100) : 0

  return (
    <section className="rounded-2xl border border-white/10 bg-navy-800/70 p-6 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-spark-400">
        {category.name} quiz complete
      </p>
      <p className="mt-3 text-5xl font-bold text-white tabular-nums">{percent}%</p>

      <div className="mx-auto mt-5 max-w-md">
        <ProgressBar value={percent} showValue={false} />
      </div>

      <dl className="mx-auto mt-6 grid max-w-md grid-cols-3 gap-3 text-sm">
        <div className="rounded-xl border border-white/10 bg-navy-900/60 p-3">
          <dt className="text-slate-400">Correct</dt>
          <dd className="text-xl font-bold text-emerald-300 tabular-nums">{correct}</dd>
        </div>
        <div className="rounded-xl border border-white/10 bg-navy-900/60 p-3">
          <dt className="text-slate-400">Incorrect</dt>
          <dd className="text-xl font-bold text-red-300 tabular-nums">{total - correct}</dd>
        </div>
        <div className="rounded-xl border border-white/10 bg-navy-900/60 p-3">
          <dt className="text-slate-400">Questions</dt>
          <dd className="text-xl font-bold text-white tabular-nums">{total}</dd>
        </div>
      </dl>

      <p className="mx-auto mt-6 max-w-lg text-sm text-slate-300">
        {percent}% — {recommendationFor(percent, category.name)}
      </p>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button onClick={onRetry}>Try this quiz again</Button>
        <Button variant="outline" onClick={onChangeCategory}>
          Choose another category
        </Button>
        <Button as="link" to="/progress" variant="ghost">
          View my progress
        </Button>
      </div>
    </section>
  )
}
