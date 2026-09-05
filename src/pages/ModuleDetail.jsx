import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import ProgressBar from '../components/ProgressBar.jsx'
import WiringDiagram from '../components/WiringDiagram.jsx'
import Disclaimer from '../components/Disclaimer.jsx'
import NotFound from './NotFound.jsx'
import { getModule, getNextModule } from '../data/modules.js'
import { getDiagram } from '../data/diagrams.js'
import { componentLibrary } from '../data/components.js'
import { sensors } from '../data/sensors.js'
import { actuators } from '../data/actuators.js'
import { useProgress } from '../context/ProgressContext.jsx'

const WEIGHTS = { visited: 20, theory: 25, diagram: 25, check: 30 }

export default function ModuleDetail() {
  const { moduleId } = useParams()
  const module = getModule(moduleId)
  const { progress, setModuleProgress } = useProgress()

  const [done, setDone] = useState({ theory: false, diagram: false, check: false })
  const [answer, setAnswer] = useState(null)
  const [checked, setChecked] = useState(false)

  // Reset the local state when the learner opens a different module.
  useEffect(() => {
    setDone({ theory: false, diagram: false, check: false })
    setAnswer(null)
    setChecked(false)
  }, [moduleId])

  const percent = useMemo(() => {
    if (!module) return 0
    let total = WEIGHTS.visited
    if (done.theory) total += WEIGHTS.theory
    if (done.diagram) total += WEIGHTS.diagram
    if (done.check) total += WEIGHTS.check
    return total
  }, [module, done])

  useEffect(() => {
    if (!module) return
    setModuleProgress(module.id, percent)
  }, [module, percent, setModuleProgress])

  if (!module) return <NotFound />

  const diagram = getDiagram(module.diagramId)
  const next = getNextModule(module.id)
  const saved = progress.modules[module.id] ?? 0
  const answeredCorrectly = checked && answer === module.check.answerIndex

  const submitCheck = () => {
    setChecked(true)
    if (answer === module.check.answerIndex) {
      setDone((current) => ({ ...current, check: true }))
    }
  }

  return (
    <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-400">
        <Link to="/learn" className="hover:text-spark-400">
          Learn
        </Link>
        <span className="px-2">/</span>
        <span className="text-slate-300">{module.title}</span>
      </nav>

      <header className="mt-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={module.difficulty}>{module.difficulty}</Badge>
          <Badge>{module.duration}</Badge>
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {module.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-300">{module.intro}</p>
        <div className="mt-6 max-w-sm">
          <ProgressBar value={Math.max(saved, percent)} label="Module progress" />
        </div>
      </header>

      <section className="mt-10 rounded-2xl border border-white/10 bg-navy-800/70 p-6">
        <h2 className="text-lg font-bold text-white">Learning objectives</h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-300">
          {module.objectives.map((objective) => (
            <li key={objective}>{objective}</li>
          ))}
        </ul>
      </section>

      <section className="mt-10" aria-labelledby="theory-heading">
        <h2 id="theory-heading" className="text-2xl font-bold text-white">
          Theory
        </h2>
        <div className="mt-5 space-y-4">
          {module.theory.map((block) => (
            <div key={block.heading} className="rounded-2xl border border-white/10 bg-navy-800/70 p-6">
              <h3 className="text-base font-bold text-spark-400">{block.heading}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{block.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-5">
          <Button
            variant={done.theory ? 'outline' : 'primary'}
            onClick={() => setDone((current) => ({ ...current, theory: true }))}
            disabled={done.theory}
          >
            {done.theory ? 'Theory marked as read' : 'Mark theory as read'}
          </Button>
        </div>
      </section>

      <section className="mt-12" aria-labelledby="components-heading">
        <h2 id="components-heading" className="text-2xl font-bold text-white">
          Components in this system
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {module.componentKeys.map((key) => {
            const info = componentLibrary[key]
            if (!info) return null
            return (
              <div key={key} className="rounded-2xl border border-white/10 bg-navy-800/70 p-5">
                <h3 className="text-base font-bold text-white">{info.label}</h3>
                <p className="mt-2 text-sm text-slate-300">{info.function}</p>
                <p className="mt-2 text-xs text-slate-400">{info.role}</p>
              </div>
            )
          })}
        </div>
      </section>

      {diagram ? (
        <section className="mt-12" aria-labelledby="diagram-heading">
          <h2 id="diagram-heading" className="text-2xl font-bold text-white">
            Interactive wiring diagram
          </h2>
          <p className="mt-2 text-sm text-slate-300">{diagram.summary}</p>
          <div className="mt-5">
            <WiringDiagram
              diagram={diagram}
              onComponentSelect={() => setDone((current) => ({ ...current, diagram: true }))}
            />
          </div>
        </section>
      ) : null}

      {module.showSensorLibrary ? (
        <section className="mt-12" aria-labelledby="sensor-heading">
          <h2 id="sensor-heading" className="text-2xl font-bold text-white">
            Sensor library
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {sensors.map((sensor) => (
              <div key={sensor.id} className="rounded-2xl border border-white/10 bg-navy-800/70 p-5">
                <h3 className="text-base font-bold text-white">{sensor.name}</h3>
                <dl className="mt-3 space-y-2 text-sm text-slate-300">
                  <div>
                    <dt className="font-semibold text-slate-100">Function</dt>
                    <dd>{sensor.function}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-100">Operating principle</dt>
                    <dd>{sensor.principle}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-100">Wiring concept</dt>
                    <dd>{sensor.wiring}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-100">Signal concept</dt>
                    <dd>{sensor.signal}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-100">Common failure symptoms</dt>
                    <dd>{sensor.symptoms.join(', ')}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-100">Diagnostic approach</dt>
                    <dd>{sensor.diagnosis}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {module.showActuatorLibrary ? (
        <section className="mt-12" aria-labelledby="actuator-heading">
          <h2 id="actuator-heading" className="text-2xl font-bold text-white">
            Actuator library
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {actuators.map((actuator) => (
              <div key={actuator.id} className="rounded-2xl border border-white/10 bg-navy-800/70 p-5">
                <h3 className="text-base font-bold text-white">{actuator.name}</h3>
                <p className="mt-2 text-sm text-slate-300">{actuator.what}</p>
                <p className="mt-3 text-xs uppercase tracking-wider text-slate-400">Control chain</p>
                <p className="mt-1 text-sm text-spark-400">{actuator.chain.join(' → ')}</p>
                <p className="mt-3 text-sm text-slate-300">
                  <span className="font-semibold text-slate-100">Control: </span>
                  {actuator.controlled}
                </p>
                <p className="mt-2 text-sm text-slate-300">
                  <span className="font-semibold text-slate-100">Testing: </span>
                  {actuator.testing}
                </p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section className="mt-12 grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-navy-800/70 p-6">
          <h2 className="text-lg font-bold text-white">{module.practical.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">{module.practical.body}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-navy-800/70 p-6">
          <h2 className="text-lg font-bold text-white">Common faults</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-300">
            {module.faults.map((fault) => (
              <li key={fault}>{fault}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-6 rounded-2xl border border-white/10 bg-navy-800/70 p-6">
        <h2 className="text-lg font-bold text-white">Testing procedure</h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-slate-300">
          {module.testing.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className="mt-4 text-xs text-slate-500">
          Typical values vary depending on the vehicle. Always compare with the manufacturer&apos;s
          specification.
        </p>
      </section>

      <section className="mt-12" aria-labelledby="check-heading">
        <h2 id="check-heading" className="text-2xl font-bold text-white">
          Quick knowledge check
        </h2>
        <div className="mt-5 rounded-2xl border border-white/10 bg-navy-800/70 p-6">
          <p className="text-base font-semibold text-white">{module.check.question}</p>
          <fieldset className="mt-4">
            <legend className="sr-only">Answer options</legend>
            <div className="space-y-2">
              {module.check.options.map((option, index) => {
                const selected = answer === index
                const correct = checked && index === module.check.answerIndex
                const wrong = checked && selected && index !== module.check.answerIndex
                let tone = 'border-white/15 hover:border-spark-400/60'
                if (correct) tone = 'border-emerald-400 bg-emerald-400/10'
                else if (wrong) tone = 'border-red-400 bg-red-400/10'
                else if (selected) tone = 'border-spark-400 bg-spark-500/10'

                return (
                  <label
                    key={option}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm text-slate-200 ${tone}`}
                  >
                    <input
                      type="radio"
                      name="knowledge-check"
                      checked={selected}
                      disabled={answeredCorrectly}
                      onChange={() => {
                        setAnswer(index)
                        setChecked(false)
                      }}
                      className="mt-0.5 h-4 w-4 accent-[#12b3ee]"
                    />
                    <span>{option}</span>
                  </label>
                )
              })}
            </div>
          </fieldset>

          <div className="mt-5 flex flex-wrap gap-3">
            <Button onClick={submitCheck} disabled={answer === null || answeredCorrectly}>
              Check my answer
            </Button>
            {checked && !answeredCorrectly ? (
              <Button
                variant="outline"
                onClick={() => {
                  setChecked(false)
                  setAnswer(null)
                }}
              >
                Try Again
              </Button>
            ) : null}
          </div>

          {checked ? (
            <p
              aria-live="polite"
              className={`mt-4 rounded-xl border p-3 text-sm ${
                answeredCorrectly
                  ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-200'
                  : 'border-red-400/40 bg-red-400/10 text-red-200'
              }`}
            >
              <span className="font-semibold">{answeredCorrectly ? 'Correct! ' : 'Not quite. '}</span>
              {module.check.explanation}
            </p>
          ) : null}
        </div>
      </section>

      <div className="mt-10">
        <Disclaimer />
      </div>

      <nav className="mt-8 flex flex-wrap items-center justify-between gap-3" aria-label="Module navigation">
        <Button as="link" to="/learn" variant="outline">
          Back to all modules
        </Button>
        <div className="flex flex-wrap gap-3">
          <Button as="link" to={`/quiz?category=${module.quizCategory}`} variant="ghost">
            Take the {module.title} quiz
          </Button>
          {next ? (
            <Button as="link" to={`/learn/${next.id}`}>
              Next lesson: {next.title}
            </Button>
          ) : (
            <Button as="link" to="/diagnostics" variant="accent">
              Try the Diagnostics Lab
            </Button>
          )}
        </div>
      </nav>
    </article>
  )
}
