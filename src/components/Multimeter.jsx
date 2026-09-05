import { useEffect, useState } from 'react'

const MODES = [
  { id: 'voltage', label: 'DC Voltage', unit: 'V' },
  { id: 'resistance', label: 'Resistance', unit: 'Ω' },
  { id: 'continuity', label: 'Continuity', unit: '' },
]

/**
 * Virtual Multimeter — simulation only.
 * Readings come from the selected exercise data, not from a real vehicle.
 */
export default function Multimeter({ testPoints, scenarioId }) {
  const [mode, setMode] = useState('voltage')
  const [pointId, setPointId] = useState('')
  const [reading, setReading] = useState(null)

  // A new scenario means a fresh meter.
  useEffect(() => {
    setMode('voltage')
    setPointId('')
    setReading(null)
  }, [scenarioId])

  const measure = () => {
    const point = testPoints.find((item) => item.id === pointId)
    if (!point) {
      setReading({ value: '---', note: 'Select a test point first.' })
      return
    }
    const value = point.readings[mode] ?? '—'
    const note =
      mode === 'continuity'
        ? value.toLowerCase().startsWith('continuity')
          ? 'Beep — the path is complete.'
          : 'No beep — the path is not complete.'
        : `${MODES.find((item) => item.id === mode).label} at ${point.label}.`
    setReading({ value, note })
  }

  return (
    <section
      aria-labelledby="multimeter-heading"
      className="rounded-2xl border border-white/10 bg-navy-800/70 p-5"
    >
      <h3 id="multimeter-heading" className="text-lg font-bold text-white">
        Virtual Multimeter — Simulation
      </h3>
      <p className="mt-1 text-xs text-slate-400">
        Simulated educational values. They are not measurements from a real vehicle.
      </p>

      <div className="mt-4 rounded-2xl border border-white/10 bg-navy-950 p-4">
        <div className="rounded-xl border border-emerald-400/20 bg-black/70 p-4 text-right font-mono">
          <p className="text-[10px] uppercase tracking-widest text-emerald-400/70">
            {MODES.find((item) => item.id === mode).label}
          </p>
          <p className="text-3xl font-bold text-emerald-300 sm:text-4xl" aria-live="polite">
            {reading ? reading.value : '- - -'}
          </p>
        </div>

        <fieldset className="mt-4">
          <legend className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Measurement mode
          </legend>
          <div className="grid grid-cols-3 gap-2">
            {MODES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setMode(item.id)
                  setReading(null)
                }}
                aria-pressed={mode === item.id}
                className={`rounded-lg border px-2 py-2 text-xs font-semibold transition-colors ${
                  mode === item.id
                    ? 'border-spark-400 bg-spark-500/15 text-spark-400'
                    : 'border-white/15 text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-4">
          <label htmlFor="test-point" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
            Test point
          </label>
          <select
            id="test-point"
            value={pointId}
            onChange={(event) => {
              setPointId(event.target.value)
              setReading(null)
            }}
            className="w-full rounded-lg border border-white/15 bg-navy-900 px-3 py-2 text-sm text-white"
          >
            <option value="">Choose where to place the probes…</option>
            {testPoints.map((point) => (
              <option key={point.id} value={point.id}>
                {point.label}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={measure}
          className="mt-4 w-full rounded-xl bg-ember-500 px-4 py-2.5 text-sm font-semibold text-navy-950 transition-colors hover:bg-ember-400"
        >
          Take Measurement
        </button>
      </div>

      {reading?.note ? <p className="mt-3 text-sm text-slate-300">{reading.note}</p> : null}
    </section>
  )
}
