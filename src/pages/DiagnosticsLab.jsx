import { useState } from 'react'
import SectionTitle from '../components/SectionTitle.jsx'
import Badge from '../components/Badge.jsx'
import WiringDiagram from '../components/WiringDiagram.jsx'
import Multimeter from '../components/Multimeter.jsx'
import DiagnosticPanel from '../components/DiagnosticPanel.jsx'
import Disclaimer from '../components/Disclaimer.jsx'
import { diagnosticScenarios } from '../data/diagnosticScenarios.js'
import { getDiagram } from '../data/diagrams.js'
import { useProgress } from '../context/ProgressContext.jsx'

export default function DiagnosticsLab() {
  const { progress, completeScenario } = useProgress()
  const [scenarioId, setScenarioId] = useState(diagnosticScenarios[0].id)
  const [resetKey, setResetKey] = useState(0)

  const scenario = diagnosticScenarios.find((item) => item.id === scenarioId)
  const diagram = getDiagram(scenario.diagramId)

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <SectionTitle
        eyebrow="Diagnostics Lab"
        title="Find the fault, then explain it"
        description="Read the complaint, study the circuit, take simulated measurements and decide what is wrong. Every reading here is a simulation."
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="space-y-3">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Scenarios</h2>
          <ul className="space-y-2">
            {diagnosticScenarios.map((item) => {
              const isActive = item.id === scenarioId
              const isSolved = progress.diagnostics.includes(item.id)
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => setScenarioId(item.id)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`w-full rounded-xl border p-3 text-left transition-colors ${
                      isActive
                        ? 'border-spark-400 bg-spark-500/10'
                        : 'border-white/10 bg-navy-800/60 hover:border-spark-400/50'
                    }`}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-white">{item.title}</span>
                      {isSolved ? <Badge tone="Beginner">Solved</Badge> : null}
                    </span>
                    <span className="mt-1 block text-xs text-slate-400">{item.difficulty}</span>
                  </button>
                </li>
              )
            })}
          </ul>
          <Disclaimer />
        </aside>

        <div className="space-y-6">
          <DiagnosticPanel
            key={`${scenario.id}-${resetKey}`}
            scenario={scenario}
            onSolved={completeScenario}
            onReset={() => setResetKey((value) => value + 1)}
          />

          {diagram ? (
            <section aria-labelledby="scenario-diagram-heading">
              <h2 id="scenario-diagram-heading" className="text-lg font-bold text-white">
                Circuit for this scenario
              </h2>
              <p className="mt-1 text-sm text-slate-300">{diagram.summary}</p>
              <div className="mt-4">
                <WiringDiagram diagram={diagram} showInfoPanel={false} />
              </div>
            </section>
          ) : null}

          <Multimeter testPoints={scenario.testPoints} scenarioId={`${scenario.id}-${resetKey}`} />

          <section className="rounded-2xl border border-white/10 bg-navy-800/70 p-5">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Available test points
            </h2>
            <ul className="mt-3 grid gap-2 text-sm text-slate-300 sm:grid-cols-2">
              {scenario.testPoints.map((point) => (
                <li key={point.id} className="rounded-xl border border-white/10 bg-navy-900/60 p-3">
                  {point.label}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}
