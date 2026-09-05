import { useEffect, useState } from 'react'
import SectionTitle from '../components/SectionTitle.jsx'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import Disclaimer from '../components/Disclaimer.jsx'
import { wiringExercises } from '../data/wiringExercises.js'
import { checkCircuitOrder } from '../utils/circuitLogic.js'
import { useProgress } from '../context/ProgressContext.jsx'

export default function WiringLab() {
  const { progress, completeWiringExercise } = useProgress()
  const [exerciseId, setExerciseId] = useState(wiringExercises[0].id)
  const [chain, setChain] = useState([])
  const [feedback, setFeedback] = useState(null)
  const [showHint, setShowHint] = useState(false)

  const exercise = wiringExercises.find((item) => item.id === exerciseId)

  useEffect(() => {
    setChain([])
    setFeedback(null)
    setShowHint(false)
  }, [exerciseId])

  const addComponent = (key) => {
    setChain((current) => [...current, key])
    setFeedback(null)
  }

  const removeAt = (index) => {
    setChain((current) => current.filter((_, position) => position !== index))
    setFeedback(null)
  }

  const checkAnswer = () => {
    const result = checkCircuitOrder(chain, exercise)
    setFeedback(result)
    if (result.status === 'correct') completeWiringExercise(exercise.id)
  }

  const resetCircuit = () => {
    setChain([])
    setFeedback(null)
    setShowHint(false)
  }

  const solved = progress.wiring.includes(exercise.id)

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <SectionTitle
        eyebrow="Wiring Lab"
        title="Practice building simple circuits"
        description="Add components in the order the current should follow, from the power source all the way back to ground."
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="space-y-3">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Exercises</h2>
          <ul className="space-y-2">
            {wiringExercises.map((item) => {
              const isActive = item.id === exerciseId
              const isSolved = progress.wiring.includes(item.id)
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => setExerciseId(item.id)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`w-full rounded-xl border p-3 text-left transition-colors ${
                      isActive
                        ? 'border-spark-400 bg-spark-500/10'
                        : 'border-white/10 bg-navy-800/60 hover:border-spark-400/50'
                    }`}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-white">{item.title}</span>
                      {isSolved ? <Badge tone="Beginner">Done</Badge> : null}
                    </span>
                    <span className="mt-1 block text-xs text-slate-400">{item.difficulty}</span>
                  </button>
                </li>
              )
            })}
          </ul>
          <Disclaimer />
        </aside>

        <section className="space-y-6" aria-labelledby="exercise-heading">
          <div className="rounded-2xl border border-white/10 bg-navy-800/70 p-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone={exercise.difficulty}>{exercise.difficulty}</Badge>
              {solved ? <Badge tone="Beginner">Completed</Badge> : null}
            </div>
            <h2 id="exercise-heading" className="mt-3 text-xl font-bold text-white">
              {exercise.title}
            </h2>
            <p className="mt-2 text-sm text-slate-300">{exercise.brief}</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-navy-800/70 p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Component toolbox
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {exercise.toolbox.map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => addComponent(key)}
                  className="rounded-xl border border-white/15 bg-navy-900 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-spark-400 hover:text-spark-400"
                >
                  + {exercise.componentLabels[key]}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-navy-900/80 p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Your circuit
            </h3>
            {chain.length === 0 ? (
              <p className="mt-4 rounded-xl border border-dashed border-white/15 p-6 text-center text-sm text-slate-400">
                The circuit is empty. Start with the component that supplies the power.
              </p>
            ) : (
              <ol className="mt-4 flex flex-wrap items-center gap-2">
                {chain.map((key, index) => (
                  <li key={`${key}-${index}`} className="flex items-center gap-2">
                    <span className="flex items-center gap-2 rounded-xl border border-spark-400/40 bg-spark-500/10 px-3 py-2 text-sm font-semibold text-white">
                      {exercise.componentLabels[key]}
                      <button
                        type="button"
                        onClick={() => removeAt(index)}
                        className="rounded-md px-1 text-xs text-slate-300 hover:text-red-300"
                      >
                        <span className="sr-only">
                          Remove {exercise.componentLabels[key]} from the circuit
                        </span>
                        ✕
                      </button>
                    </span>
                    {index < chain.length - 1 ? (
                      <span aria-hidden="true" className="text-ember-400">
                        →
                      </span>
                    ) : null}
                  </li>
                ))}
              </ol>
            )}

            <div className="mt-6 flex flex-wrap gap-2">
              <Button onClick={checkAnswer}>Check Answer</Button>
              <Button variant="outline" onClick={() => setShowHint(true)} disabled={showHint}>
                Show Hint
              </Button>
              <Button variant="ghost" onClick={resetCircuit}>
                Reset Circuit
              </Button>
            </div>

            {showHint ? (
              <p className="mt-4 rounded-xl border border-spark-400/25 bg-spark-500/5 p-3 text-sm text-spark-400">
                Hint: {exercise.hint}
              </p>
            ) : null}

            {feedback ? (
              <div
                aria-live="polite"
                className={`mt-4 rounded-xl border p-4 text-sm ${
                  feedback.status === 'correct'
                    ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-200'
                    : 'border-ember-500/40 bg-ember-500/10 text-ember-400'
                }`}
              >
                <p className="font-semibold">{feedback.message}</p>
                {feedback.status === 'correct' ? (
                  <p className="mt-1 text-slate-200">{exercise.successNote}</p>
                ) : null}
              </div>
            ) : null}
          </div>
        </section>
      </div>
    </div>
  )
}
