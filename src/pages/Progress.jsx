import SectionTitle from '../components/SectionTitle.jsx'
import ProgressBar from '../components/ProgressBar.jsx'
import Button from '../components/Button.jsx'
import Badge from '../components/Badge.jsx'
import { modules } from '../data/modules.js'
import { quizCategories } from '../data/quizQuestions.js'
import { diagnosticScenarios } from '../data/diagnosticScenarios.js'
import { wiringExercises } from '../data/wiringExercises.js'
import { overallProgress } from '../utils/progress.js'
import { useProgress } from '../context/ProgressContext.jsx'

export default function Progress() {
  const { progress, resetProgress } = useProgress()

  const totals = {
    moduleIds: modules.map((module) => module.id),
    quizCategoryCount: quizCategories.length,
    scenarioCount: diagnosticScenarios.length,
    exerciseCount: wiringExercises.length,
  }
  const summary = overallProgress(progress, totals)
  const completedModules = modules.filter((module) => (progress.modules[module.id] ?? 0) >= 100)

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <SectionTitle
        eyebrow="Progress"
        title="Your learning dashboard"
        description="This dashboard is stored only in this browser, because the prototype has no backend or user account."
      />

      <div className="mt-8 grid gap-5 lg:grid-cols-4">
        <div className="rounded-2xl border border-spark-400/30 bg-spark-500/5 p-6 lg:col-span-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-spark-400">
            Overall progress
          </p>
          <p className="mt-2 text-5xl font-bold text-white tabular-nums">{summary.overall}%</p>
          <div className="mt-4">
            <ProgressBar value={summary.overall} showValue={false} />
          </div>
          <p className="mt-4 text-xs text-slate-400">
            Learning modules count for 40%. Quizzes, diagnostics and wiring exercises count for 20%
            each.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-4">
          {[
            { label: 'Modules', value: `${completedModules.length}/${modules.length}`, hint: 'completed' },
            {
              label: 'Quizzes',
              value: `${Object.keys(progress.quizzes).length}/${quizCategories.length}`,
              hint: 'categories attempted',
            },
            {
              label: 'Diagnostics',
              value: `${progress.diagnostics.length}/${diagnosticScenarios.length}`,
              hint: 'scenarios solved',
            },
            {
              label: 'Wiring exercises',
              value: `${progress.wiring.length}/${wiringExercises.length}`,
              hint: 'circuits completed',
            },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl border border-white/10 bg-navy-800/70 p-6">
              <p className="text-xs uppercase tracking-wider text-slate-400">{item.label}</p>
              <p className="mt-2 text-3xl font-bold text-white tabular-nums">{item.value}</p>
              <p className="mt-1 text-xs text-slate-500">{item.hint}</p>
            </div>
          ))}
        </div>
      </div>

      <section className="mt-12 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-navy-800/70 p-6">
          <h2 className="text-lg font-bold text-white">Learning modules</h2>
          <ul className="mt-5 space-y-4">
            {modules.map((module) => (
              <li key={module.id}>
                <ProgressBar value={progress.modules[module.id] ?? 0} label={module.title} />
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-white/10 bg-navy-800/70 p-6">
            <h2 className="text-lg font-bold text-white">Quiz results</h2>
            {Object.keys(progress.quizzes).length === 0 ? (
              <p className="mt-3 text-sm text-slate-400">
                No quizzes taken yet. Every quiz you finish appears here.
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {quizCategories
                  .filter((category) => progress.quizzes[category.id])
                  .map((category) => {
                    const entry = progress.quizzes[category.id]
                    return (
                      <li
                        key={category.id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-navy-900/60 p-3 text-sm"
                      >
                        <span className="text-slate-200">{category.name}</span>
                        <span className="text-slate-400 tabular-nums">
                          {entry.correct}/{entry.total}
                        </span>
                        <Badge tone={entry.percent >= 70 ? 'Beginner' : 'Advanced'}>
                          {entry.percent}%
                        </Badge>
                      </li>
                    )
                  })}
              </ul>
            )}
          </div>

          <div className="rounded-2xl border border-white/10 bg-navy-800/70 p-6">
            <h2 className="text-lg font-bold text-white">Practical work</h2>
            <div className="mt-4 space-y-4">
              <ProgressBar value={summary.diagnostics} label="Diagnostics scenarios solved" />
              <ProgressBar value={summary.wiring} label="Wiring exercises completed" />
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <Button as="link" to="/diagnostics" size="sm" variant="outline">
                Diagnostics Lab
              </Button>
              <Button as="link" to="/wiring-lab" size="sm" variant="outline">
                Wiring Lab
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-white/10 bg-navy-900/70 p-6">
        <h2 className="text-lg font-bold text-white">About this data</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300">
          Progress is saved with your browser&apos;s localStorage. It stays on this device only: it
          is not sent anywhere, it is not shared between browsers or devices, and clearing your
          browser data removes it.
        </p>
        <div className="mt-5">
          <Button variant="danger" onClick={resetProgress}>
            Reset all progress
          </Button>
        </div>
      </section>
    </div>
  )
}
