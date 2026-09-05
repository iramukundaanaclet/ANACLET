import SectionTitle from '../components/SectionTitle.jsx'
import Button from '../components/Button.jsx'
import Disclaimer from '../components/Disclaimer.jsx'

const audience = [
  'Automotive technology students',
  'Mechanical engineering students',
  'Automotive electrical students',
  'Beginner mechanics',
  'Working technicians refreshing the basics',
  'Teachers and instructors looking for visual explanations',
]

const steps = [
  {
    title: 'Learn',
    text: 'Short beginner-friendly theory explains what voltage, current, resistance, ground and each component actually do.',
  },
  {
    title: 'See',
    text: 'Original simplified diagrams show power, signal and ground paths with different colours and line styles.',
  },
  {
    title: 'Connect',
    text: 'In the Wiring Lab you build circuits yourself, in the order the current follows.',
  },
  {
    title: 'Test',
    text: 'The virtual multimeter gives simulated voltage, resistance and continuity values at chosen test points.',
  },
  {
    title: 'Diagnose',
    text: 'Diagnostics scenarios ask you to find the fault and then explain what caused the symptom.',
  },
]

export default function About() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <SectionTitle
        eyebrow="About"
        title="About AutoWire Academy"
        description="AutoWire Academy is an educational website that helps learners understand vehicle electrical systems and wiring through visual, interactive and practical learning."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        <section className="rounded-2xl border border-white/10 bg-navy-800/70 p-6 lg:col-span-2">
          <h2 className="text-lg font-bold text-white">How the learning works</h2>
          <ol className="mt-5 space-y-4">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-spark-400/40 bg-spark-500/10 text-sm font-bold text-spark-400">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <p className="font-semibold text-white">{step.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="rounded-2xl border border-white/10 bg-navy-800/70 p-6">
          <h2 className="text-lg font-bold text-white">Who it is for</h2>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            {audience.map((item) => (
              <li key={item} className="flex gap-2">
                <span aria-hidden="true" className="text-spark-400">
                  •
                </span>
                {item}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-navy-800/70 p-6">
          <h2 className="text-lg font-bold text-white">What this prototype is not</h2>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-300">
            <li>It does not connect to a real vehicle, ECU, OBD-II port or scan tool.</li>
            <li>It has no user accounts, no backend and no database.</li>
            <li>
              Diagrams are original teaching drawings. They are not manufacturer wiring diagrams and
              they do not describe any specific vehicle.
            </li>
            <li>
              Values shown are typical examples. Real values vary depending on the vehicle and the
              conditions of the test.
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-white/10 bg-navy-800/70 p-6">
          <h2 className="text-lg font-bold text-white">Your data</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Module progress, quiz scores, solved diagnostics and completed wiring exercises are
            stored in your browser with localStorage. Nothing is uploaded, nothing is shared between
            devices, and you can erase everything from the Progress page at any time.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button as="link" to="/learn">
              Start Learning
            </Button>
            <Button as="link" to="/progress" variant="outline">
              View Progress
            </Button>
          </div>
        </div>
      </section>

      <div className="mt-8 max-w-3xl">
        <Disclaimer />
      </div>
    </div>
  )
}
