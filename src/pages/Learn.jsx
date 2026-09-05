import { useMemo, useState } from 'react'
import SectionTitle from '../components/SectionTitle.jsx'
import ModuleCard from '../components/ModuleCard.jsx'
import ProgressBar from '../components/ProgressBar.jsx'
import { modules } from '../data/modules.js'
import { useProgress } from '../context/ProgressContext.jsx'
import { averagePercent } from '../utils/progress.js'

const levels = ['All', 'Beginner', 'Intermediate', 'Advanced']

export default function Learn() {
  const { progress } = useProgress()
  const [level, setLevel] = useState('All')
  const [query, setQuery] = useState('')

  const visible = useMemo(() => {
    const search = query.trim().toLowerCase()
    return modules.filter((module) => {
      const matchesLevel = level === 'All' || module.difficulty === level
      const matchesSearch =
        search === '' ||
        module.title.toLowerCase().includes(search) ||
        module.description.toLowerCase().includes(search)
      return matchesLevel && matchesSearch
    })
  }, [level, query])

  const overall = averagePercent(modules.map((module) => progress.modules[module.id] ?? 0))

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <SectionTitle
        eyebrow="Learn"
        title="Learning modules"
        description="Work through the modules in order, or jump to the topic you need. Your progress is saved in this browser."
      />

      <div className="mt-8 max-w-md">
        <ProgressBar value={overall} label="Learning progress" />
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="w-full sm:max-w-xs">
          <label htmlFor="module-search" className="mb-1.5 block text-sm font-medium text-slate-300">
            Search modules
          </label>
          <input
            id="module-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="For example: battery"
            className="w-full rounded-xl border border-white/15 bg-navy-900 px-3 py-2 text-sm text-white placeholder:text-slate-500"
          />
        </div>

        <fieldset>
          <legend className="mb-1.5 text-sm font-medium text-slate-300">Difficulty</legend>
          <div className="flex flex-wrap gap-2">
            {levels.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setLevel(item)}
                aria-pressed={level === item}
                className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                  level === item
                    ? 'border-spark-400 bg-spark-500/15 text-spark-400'
                    : 'border-white/15 text-slate-300 hover:text-white'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      {visible.length === 0 ? (
        <p className="mt-12 rounded-2xl border border-white/10 bg-navy-800/70 p-8 text-center text-sm text-slate-300">
          No modules match that search. Try a different word or choose “All”.
        </p>
      ) : (
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((module) => (
            <ModuleCard key={module.id} module={module} progress={progress.modules[module.id] ?? 0} />
          ))}
        </div>
      )}
    </div>
  )
}
