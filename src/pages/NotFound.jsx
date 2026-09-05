import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'

const suggestions = [
  { to: '/learn', label: 'Learning modules' },
  { to: '/wiring-lab', label: 'Wiring Lab' },
  { to: '/diagnostics', label: 'Diagnostics Lab' },
  { to: '/diagrams', label: 'Wiring Diagrams' },
  { to: '/quiz', label: 'Quiz' },
  { to: '/progress', label: 'Progress' },
]

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-20 text-center sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-spark-400">
        Open circuit
      </p>
      <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">Page not found</h1>
      <p className="mt-4 text-base leading-relaxed text-slate-300">
        This address does not exist in AutoWire Academy. The link may be mistyped, or the page may
        have moved.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button as="link" to="/">
          Back to Home
        </Button>
        <Button as="link" to="/learn" variant="outline">
          Start Learning
        </Button>
      </div>

      <ul className="mt-10 flex flex-wrap justify-center gap-2">
        {suggestions.map((item) => (
          <li key={item.to}>
            <Link
              to={item.to}
              className="inline-flex rounded-full border border-white/15 px-3 py-1.5 text-sm text-slate-300 transition-colors hover:border-spark-400 hover:text-spark-400"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
