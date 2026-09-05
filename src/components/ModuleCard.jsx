import Badge from './Badge.jsx'
import Button from './Button.jsx'
import ProgressBar from './ProgressBar.jsx'

export default function ModuleCard({ module, progress = 0 }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-white/10 bg-navy-800/70 p-6 transition-colors hover:border-spark-400/50">
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone={module.difficulty}>{module.difficulty}</Badge>
        <Badge>{module.duration}</Badge>
      </div>

      <h3 className="mt-4 text-lg font-bold text-white">{module.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">{module.description}</p>

      <div className="mt-5">
        <ProgressBar value={progress} label="Your progress" />
      </div>

      <div className="mt-5">
        <Button as="link" to={`/learn/${module.id}`} variant="outline" size="sm" className="w-full">
          {progress > 0 ? 'Continue Learning' : 'Start Learning'}
        </Button>
      </div>
    </article>
  )
}
