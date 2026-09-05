import { useEffect, useState } from 'react'
import Badge from './Badge.jsx'
import Button from './Button.jsx'

export default function DiagnosticPanel({ scenario, onSolved, onReset }) {
  const [choice, setChoice] = useState('')
  const [result, setResult] = useState(null)
  const [hintsShown, setHintsShown] = useState(0)

  useEffect(() => {
    setChoice('')
    setResult(null)
    setHintsShown(0)
  }, [scenario.id])

  const submitDiagnosis = () => {
    if (!choice) return
    const correct = choice === scenario.answerId
    setResult(correct ? 'correct' : 'incorrect')
    if (correct) onSolved(scenario.id)
  }

  const reset = () => {
    setChoice('')
    setResult(null)
    setHintsShown(0)
    onReset?.()
  }

  return (
    <section className="space-y-5" aria-labelledby="diagnosis-heading">
      <div className="rounded-2xl border border-white/10 bg-navy-800/70 p-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={scenario.difficulty}>{scenario.difficulty}</Badge>
          <Badge>Simulated scenario</Badge>
        </div>
        <h2 id="diagnosis-heading" className="mt-3 text-xl font-bold text-white">
          {scenario.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">{scenario.complaint}</p>

        <h3 className="mt-5 text-sm font-semibold uppercase tracking-wider text-slate-400">
          Reported symptoms
        </h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-300">
          {scenario.symptoms.map((symptom) => (
            <li key={symptom}>{symptom}</li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl border border-white/10 bg-navy-800/70 p-5">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
          Your diagnosis
        </h3>
        <fieldset className="mt-3">
          <legend className="sr-only">Choose the fault you have identified</legend>
          <div className="space-y-2">
            {scenario.candidates.map((candidate) => (
              <label
                key={candidate.id}
                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm text-slate-200 transition-colors ${
                  choice === candidate.id
                    ? 'border-spark-400 bg-spark-500/10'
                    : 'border-white/15 hover:border-spark-400/60'
                }`}
              >
                <input
                  type="radio"
                  name={`diagnosis-${scenario.id}`}
                  value={candidate.id}
                  checked={choice === candidate.id}
                  disabled={result === 'correct'}
                  onChange={(event) => setChoice(event.target.value)}
                  className="mt-0.5 h-4 w-4 accent-[#12b3ee]"
                />
                <span>{candidate.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-5 flex flex-wrap gap-2">
          <Button onClick={submitDiagnosis} disabled={!choice || result === 'correct'}>
            Diagnose
          </Button>
          <Button
            variant="outline"
            onClick={() => setHintsShown((count) => Math.min(count + 1, scenario.hints.length))}
            disabled={hintsShown >= scenario.hints.length}
          >
            Show Hint
          </Button>
          <Button variant="ghost" onClick={reset}>
            Reset Scenario
          </Button>
        </div>

        {hintsShown > 0 ? (
          <ul className="mt-4 space-y-2" aria-live="polite">
            {scenario.hints.slice(0, hintsShown).map((hint, index) => (
              <li
                key={hint}
                className="rounded-xl border border-spark-400/25 bg-spark-500/5 p-3 text-sm text-spark-400"
              >
                Hint {index + 1}: {hint}
              </li>
            ))}
          </ul>
        ) : null}

        {result === 'incorrect' ? (
          <p
            className="mt-4 rounded-xl border border-red-400/40 bg-red-400/10 p-3 text-sm text-red-200"
            aria-live="polite"
          >
            Not this one. Use the multimeter on more test points and compare what arrives at each
            point with what leaves the previous one.
          </p>
        ) : null}

        {result === 'correct' ? (
          <div
            className="mt-4 space-y-3 rounded-xl border border-emerald-400/40 bg-emerald-400/10 p-4 text-sm text-slate-200"
            aria-live="polite"
          >
            <p className="text-base font-bold text-emerald-300">Correct diagnosis.</p>
            <div>
              <p className="font-semibold text-white">What the fault was</p>
              <p>{scenario.explanation.what}</p>
            </div>
            <div>
              <p className="font-semibold text-white">Why it caused the symptom</p>
              <p>{scenario.explanation.why}</p>
            </div>
            <div>
              <p className="font-semibold text-white">What test identified it</p>
              <p>{scenario.explanation.test}</p>
            </div>
            <div>
              <p className="font-semibold text-white">Basic repair concept</p>
              <p>{scenario.explanation.repair}</p>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  )
}
