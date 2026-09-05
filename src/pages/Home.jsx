import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import HeroIllustration from '../components/HeroIllustration.jsx'
import ModuleCard from '../components/ModuleCard.jsx'
import Disclaimer from '../components/Disclaimer.jsx'
import Badge from '../components/Badge.jsx'
import { modules } from '../data/modules.js'
import { diagnosticScenarios } from '../data/diagnosticScenarios.js'
import { quizCategories } from '../data/quizQuestions.js'
import { useProgress } from '../context/ProgressContext.jsx'

const reasons = [
  {
    title: 'See the circuit, not just the theory',
    body: 'Every lesson is linked to a simplified wiring diagram you can click, explore and trace.',
  },
  {
    title: 'Practice before you touch a vehicle',
    body: 'Build circuits and find simulated faults safely, as many times as you need.',
  },
  {
    title: 'Written for beginners',
    body: 'Plain language first, technical vocabulary introduced step by step.',
  },
  {
    title: 'Manufacturer-neutral',
    body: 'We teach the principles. Real specifications always come from the vehicle service information.',
  },
]

const steps = [
  { number: '01', title: 'Learn', body: 'Short beginner-friendly theory with clear objectives.' },
  { number: '02', title: 'Explore', body: 'Click components in a simplified diagram and trace the current.' },
  { number: '03', title: 'Test', body: 'Use the virtual multimeter to take simulated measurements.' },
  { number: '04', title: 'Diagnose', body: 'Find the fault in a simulated vehicle complaint and explain why.' },
]

export default function Home() {
  const { progress } = useProgress()
  const featured = modules.slice(0, 3)

  return (
    <>
      {/* Hero */}
      <section className="circuit-grid border-b border-white/10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <Badge tone="Intermediate">Interactive learning platform</Badge>
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Learn Vehicle Electrical Systems the{' '}
              <span className="text-spark-400">Interactive Way</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
              Understand automotive wiring, electrical components, testing, and fault diagnosis
              through visual lessons and practical simulations.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button as="link" to="/learn" size="lg">
                Start Learning
              </Button>
              <Button as="link" to="/wiring-lab" size="lg" variant="outline">
                Explore Wiring Lab
              </Button>
            </div>
            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div>
                <dt className="text-xs uppercase tracking-wider text-slate-400">Modules</dt>
                <dd className="text-2xl font-bold text-white tabular-nums">{modules.length}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-slate-400">Scenarios</dt>
                <dd className="text-2xl font-bold text-white tabular-nums">
                  {diagnosticScenarios.length}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-slate-400">Quiz topics</dt>
                <dd className="text-2xl font-bold text-white tabular-nums">
                  {quizCategories.length}
                </dd>
              </div>
            </dl>
          </div>
          <HeroIllustration className="h-auto w-full" />
        </div>
      </section>

      {/* Why */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionTitle
          eyebrow="Why AutoWire Academy?"
          title="Built for people who learn by seeing and doing"
          description="Vehicle electrics become much easier once you can follow the current with your own eyes."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <article key={reason.title} className="rounded-2xl border border-white/10 bg-navy-800/70 p-6">
              <h3 className="text-base font-bold text-white">{reason.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{reason.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Modules */}
      <section className="border-y border-white/10 bg-navy-900/60">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionTitle
              eyebrow="Learning modules"
              title="Start with the basics, finish with diagnosis"
              description="Ten modules take you from voltage and current all the way to a repeatable fault-finding method."
            />
            <Button as="link" to="/learn" variant="outline">
              View all modules
            </Button>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((module) => (
              <ModuleCard key={module.id} module={module} progress={progress.modules[module.id] ?? 0} />
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionTitle
          eyebrow="How it works"
          title="Learn → See → Connect → Test → Diagnose"
          description="Each stage builds on the previous one, so nothing feels like a jump into the deep end."
        />
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <li key={step.number} className="rounded-2xl border border-white/10 bg-navy-800/70 p-6">
              <p className="text-sm font-bold text-ember-400">{step.number}</p>
              <h3 className="mt-2 text-lg font-bold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Labs preview */}
      <section className="border-y border-white/10 bg-navy-900/60">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
          <article className="rounded-2xl border border-white/10 bg-navy-800/70 p-8">
            <Badge tone="Beginner">Interactive Wiring Lab</Badge>
            <h2 className="mt-4 text-2xl font-bold text-white">Build the circuit yourself</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Pick components from the toolbox and connect them in the right order: source,
              protection, control, load and the return path to ground. Check your answer, ask for a
              hint, and reset as often as you like.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-slate-300">
              <li>• Guided exercises from a simple lamp circuit to ECU-controlled actuators</li>
              <li>• Instant feedback that explains what is wrong, not just that it is wrong</li>
            </ul>
            <div className="mt-6">
              <Button as="link" to="/wiring-lab">
                Open Wiring Lab
              </Button>
            </div>
          </article>

          <article className="rounded-2xl border border-white/10 bg-navy-800/70 p-8">
            <Badge tone="Advanced">Diagnostics Lab</Badge>
            <h2 className="mt-4 text-2xl font-bold text-white">Find the fault with a virtual multimeter</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Read the customer complaint, study the circuit, take simulated measurements at
              different test points, and decide what is wrong. Every solved scenario explains what
              the fault was and why it caused the symptom.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-slate-300">
              <li>• Open circuits, blown fuses, faulty relays, poor grounds and more</li>
              <li>• DC voltage, resistance and continuity modes</li>
            </ul>
            <div className="mt-6">
              <Button as="link" to="/diagnostics" variant="accent">
                Open Diagnostics Lab
              </Button>
            </div>
          </article>
        </div>
      </section>

      {/* Quiz + CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SectionTitle
              eyebrow="Practice"
              title="Check what you know"
              description="Short quizzes for every topic, with an explanation after each answer and a recommendation at the end."
            />
            <div className="mt-8 flex flex-wrap gap-2">
              {quizCategories.map((category) => (
                <Link
                  key={category.id}
                  to="/quiz"
                  className="rounded-full border border-white/15 px-4 py-2 text-sm text-slate-300 transition-colors hover:border-spark-400 hover:text-spark-400"
                >
                  {category.name}
                </Link>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button as="link" to="/quiz">
                Take a quiz
              </Button>
              <Button as="link" to="/progress" variant="outline">
                View my progress
              </Button>
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-navy-800/70 p-6">
            <h3 className="text-lg font-bold text-white">Ready to start?</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Begin with Basic Automotive Electricity. It takes about 25 minutes and everything else
              builds on it.
            </p>
            <div className="mt-5">
              <Button as="link" to="/learn/basic-electricity" className="w-full">
                Start the first module
              </Button>
            </div>
            <div className="mt-6">
              <Disclaimer />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
