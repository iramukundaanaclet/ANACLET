import { useMemo, useState } from 'react'
import SectionTitle from '../components/SectionTitle.jsx'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import WiringDiagram from '../components/WiringDiagram.jsx'
import Disclaimer from '../components/Disclaimer.jsx'
import { diagramCategories, diagrams, difficultyLevels } from '../data/diagrams.js'

export default function WiringDiagrams() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [difficulty, setDifficulty] = useState('All')
  const [openId, setOpenId] = useState(null)

  const visible = useMemo(() => {
    const search = query.trim().toLowerCase()
    return diagrams.filter((diagram) => {
      const matchesSearch =
        search === '' ||
        diagram.title.toLowerCase().includes(search) ||
        diagram.description.toLowerCase().includes(search) ||
        diagram.system.toLowerCase().includes(search)
      const matchesCategory = category === 'All' || diagram.system === category
      const matchesDifficulty = difficulty === 'All' || diagram.difficulty === difficulty
      return matchesSearch && matchesCategory && matchesDifficulty
    })
  }, [query, category, difficulty])

  const openDiagram = diagrams.find((diagram) => diagram.id === openId) ?? null

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <SectionTitle
        eyebrow="Wiring Diagrams"
        title="Simplified educational diagram library"
        description="Original teaching diagrams, drawn to show principles clearly. They do not represent any specific vehicle."
      />

      <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_auto_auto] lg:items-end">
        <div>
          <label htmlFor="diagram-search" className="mb-1.5 block text-sm font-medium text-slate-300">
            Search diagrams
          </label>
          <input
            id="diagram-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="For example: relay"
            className="w-full rounded-xl border border-white/15 bg-navy-900 px-3 py-2 text-sm text-white placeholder:text-slate-500 lg:max-w-sm"
          />
        </div>

        <div>
          <label htmlFor="diagram-category" className="mb-1.5 block text-sm font-medium text-slate-300">
            Category
          </label>
          <select
            id="diagram-category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="w-full rounded-xl border border-white/15 bg-navy-900 px-3 py-2 text-sm text-white"
          >
            {diagramCategories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="diagram-difficulty" className="mb-1.5 block text-sm font-medium text-slate-300">
            Difficulty
          </label>
          <select
            id="diagram-difficulty"
            value={difficulty}
            onChange={(event) => setDifficulty(event.target.value)}
            className="w-full rounded-xl border border-white/15 bg-navy-900 px-3 py-2 text-sm text-white"
          >
            {difficultyLevels.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-white/10 bg-navy-800/70 p-8 text-center text-sm text-slate-300">
          No diagrams match those filters. Try another search word, or set the filters back to “All”.
        </p>
      ) : (
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((diagram) => (
            <article
              key={diagram.id}
              className="flex h-full flex-col rounded-2xl border border-white/10 bg-navy-800/70 p-6"
            >
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone={diagram.difficulty}>{diagram.difficulty}</Badge>
                <Badge>{diagram.system}</Badge>
              </div>
              <h2 className="mt-4 text-lg font-bold text-white">{diagram.title}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">
                {diagram.description}
              </p>
              <div className="mt-5">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => setOpenId(diagram.id === openId ? null : diagram.id)}
                  aria-expanded={diagram.id === openId}
                >
                  {diagram.id === openId ? 'Close Diagram' : 'Open Diagram'}
                </Button>
              </div>
            </article>
          ))}
        </div>
      )}

      {openDiagram ? (
        <section className="mt-10" aria-labelledby="open-diagram-heading">
          <h2 id="open-diagram-heading" className="text-2xl font-bold text-white">
            {openDiagram.title}
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-slate-300">{openDiagram.summary}</p>
          <div className="mt-5">
            <WiringDiagram diagram={openDiagram} />
          </div>
        </section>
      ) : null}

      <div className="mt-10 max-w-2xl">
        <Disclaimer />
      </div>
    </div>
  )
}
