export default function ProgressBar({ value, label, showValue = true, size = 'md' }) {
  const percent = Math.max(0, Math.min(100, Math.round(value ?? 0)))
  const height = size === 'sm' ? 'h-1.5' : 'h-2.5'

  return (
    <div>
      {label || showValue ? (
        <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-slate-300">
          {label ? <span>{label}</span> : <span />}
          {showValue ? <span className="tabular-nums">{percent}%</span> : null}
        </div>
      ) : null}
      <div
        className={`w-full overflow-hidden rounded-full bg-white/10 ${height}`}
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label ? `${label} progress` : 'Progress'}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-spark-500 to-spark-400 transition-[width] duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}
