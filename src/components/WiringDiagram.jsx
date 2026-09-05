import { useEffect, useMemo, useState } from 'react'
import CircuitComponent from './CircuitComponent.jsx'
import Button from './Button.jsx'
import { componentLibrary } from '../data/components.js'
import {
  WIRE_STYLES,
  buildTraceSteps,
  buildWirePath,
  describeCircuit,
  indexNodes,
} from '../utils/circuitLogic.js'

const STEP_MS = 1200

/**
 * Interactive, simplified SVG wiring diagram.
 * - click (or keyboard-select) a component to read what it does
 * - "Trace Current" walks through the circuit one step at a time
 */
export default function WiringDiagram({
  diagram,
  faultNodeId = null,
  showTrace = true,
  showInfoPanel = true,
  onComponentSelect,
}) {
  const [selectedId, setSelectedId] = useState(null)
  const [stepIndex, setStepIndex] = useState(-1)
  const [playing, setPlaying] = useState(false)

  const nodesById = useMemo(() => indexNodes(diagram.nodes), [diagram])
  const steps = useMemo(() => buildTraceSteps(diagram), [diagram])
  const description = useMemo(() => describeCircuit(diagram), [diagram])

  // Reset interaction state when a different diagram is displayed.
  useEffect(() => {
    setSelectedId(null)
    setStepIndex(-1)
    setPlaying(false)
  }, [diagram.id])

  useEffect(() => {
    if (!playing) return undefined
    const timer = window.setInterval(() => {
      setStepIndex((current) => {
        if (current >= steps.length - 1) {
          setPlaying(false)
          return current
        }
        return current + 1
      })
    }, STEP_MS)
    return () => window.clearInterval(timer)
  }, [playing, steps.length])

  const activeStep = stepIndex >= 0 ? steps[stepIndex] : null
  const activeNodeId = activeStep?.nodeId ?? null
  const litWireIds = useMemo(
    () =>
      new Set(
        steps
          .slice(0, Math.max(0, stepIndex + 1))
          .map((step) => step.wireId)
          .filter(Boolean),
      ),
    [steps, stepIndex],
  )

  const handleSelect = (nodeId) => {
    setSelectedId((current) => (current === nodeId ? null : nodeId))
    onComponentSelect?.(nodeId)
  }

  const startTrace = () => {
    if (stepIndex >= steps.length - 1) setStepIndex(0)
    else if (stepIndex < 0) setStepIndex(0)
    setPlaying(true)
  }

  const resetTrace = () => {
    setPlaying(false)
    setStepIndex(-1)
    setSelectedId(null)
  }

  const selectedNode = selectedId ? nodesById[selectedId] : null
  const selectedInfo = selectedNode ? componentLibrary[selectedNode.component] : null

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-white/10 bg-navy-900/80 p-3 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-spark-400">
            Simplified educational circuit
          </p>
          <ul className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
            {Object.entries(WIRE_STYLES).map(([key, value]) => (
              <li key={key} className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="inline-block h-0.5 w-6 rounded"
                  style={{
                    backgroundColor: value.color,
                    backgroundImage:
                      key === 'signal'
                        ? `repeating-linear-gradient(90deg, ${value.color} 0 6px, transparent 6px 11px)`
                        : undefined,
                  }}
                />
                {value.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="overflow-x-auto">
          <svg
            viewBox={`0 0 ${diagram.width} ${diagram.height}`}
            className="h-auto w-full min-w-[640px]"
            role="group"
            aria-label={description}
          >
            <desc>{description}</desc>
            {diagram.wires.map((wire) => {
              const style = WIRE_STYLES[wire.kind] ?? WIRE_STYLES.power
              const lit = litWireIds.has(wire.id)
              return (
                <path
                  key={wire.id}
                  d={buildWirePath(wire, nodesById)}
                  fill="none"
                  stroke={lit ? '#38d0ff' : style.color}
                  strokeWidth={lit ? 4 : 2.4}
                  strokeDasharray={style.dash ?? undefined}
                  className={lit && playing ? 'current-animated' : undefined}
                  opacity={lit ? 1 : 0.85}
                />
              )
            })}
            {diagram.nodes.map((node) => (
              <CircuitComponent
                key={node.id}
                node={node}
                selected={selectedId === node.id}
                active={activeNodeId === node.id}
                faulty={faultNodeId === node.id}
                onSelect={handleSelect}
              />
            ))}
          </svg>
        </div>

        <p className="mt-2 text-xs text-slate-400 sm:hidden">
          Tip: scroll the diagram sideways to see the whole circuit.
        </p>

        {showTrace ? (
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
            <Button size="sm" onClick={startTrace} disabled={playing}>
              Start Trace
            </Button>
            <Button size="sm" variant="outline" onClick={() => setPlaying(false)} disabled={!playing}>
              Pause
            </Button>
            <Button size="sm" variant="outline" onClick={resetTrace}>
              Reset
            </Button>
            <p aria-live="polite" className="ml-auto text-sm text-slate-300">
              {activeNodeId
                ? `Now at: ${nodesById[activeNodeId]?.label}`
                : 'Press “Start Trace” to follow the current.'}
            </p>
          </div>
        ) : null}
      </div>

      {showInfoPanel ? (
        <div
          className="rounded-2xl border border-white/10 bg-navy-800/70 p-5"
          aria-live="polite"
        >
          {selectedInfo && selectedNode ? (
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-white">{selectedNode.label}</h3>
              <dl className="grid gap-3 text-sm text-slate-300 sm:grid-cols-2">
                <div>
                  <dt className="font-semibold text-white">Function</dt>
                  <dd>{selectedInfo.function}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-white">Purpose</dt>
                  <dd>{selectedInfo.purpose}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-white">Terminals</dt>
                  <dd>{selectedInfo.terminals}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-white">Role in this circuit</dt>
                  <dd>{selectedInfo.role}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-white">Common faults</dt>
                  <dd>
                    <ul className="list-disc space-y-1 pl-5">
                      {selectedInfo.faults.map((fault) => (
                        <li key={fault}>{fault}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-white">Basic testing idea</dt>
                  <dd>{selectedInfo.testing}</dd>
                </div>
              </dl>
              <p className="text-xs text-slate-500">
                Typical values vary depending on the vehicle. Always use the manufacturer&apos;s data.
              </p>
            </div>
          ) : (
            <p className="text-sm text-slate-300">
              Select a component in the diagram to read what it does, how it is connected and how it
              is usually tested.
            </p>
          )}
        </div>
      ) : null}
    </div>
  )
}
