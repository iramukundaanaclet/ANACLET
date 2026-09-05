const tones = {
  Beginner: 'bg-emerald-400/10 text-emerald-300 border-emerald-400/30',
  Intermediate: 'bg-spark-400/10 text-spark-400 border-spark-400/30',
  Advanced: 'bg-ember-500/10 text-ember-400 border-ember-500/30',
  neutral: 'bg-white/5 text-slate-300 border-white/15',
}

export default function Badge({ children, tone = 'neutral', className = '' }) {
  const style = tones[tone] ?? tones.neutral
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${style} ${className}`}
    >
      {children}
    </span>
  )
}
