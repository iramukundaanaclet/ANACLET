// Frontend-only progress storage.
// Everything lives in the browser (localStorage) because this MVP has no backend.

const STORAGE_KEY = 'autowire-academy-progress-v1'

export function emptyProgress() {
  return { modules: {}, quizzes: {}, diagnostics: [], wiring: [] }
}

export function loadProgress() {
  if (typeof window === 'undefined') return emptyProgress()
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return emptyProgress()
    const parsed = JSON.parse(raw)
    return {
      modules: parsed.modules && typeof parsed.modules === 'object' ? parsed.modules : {},
      quizzes: parsed.quizzes && typeof parsed.quizzes === 'object' ? parsed.quizzes : {},
      diagnostics: Array.isArray(parsed.diagnostics) ? parsed.diagnostics : [],
      wiring: Array.isArray(parsed.wiring) ? parsed.wiring : [],
    }
  } catch {
    // Corrupted or unavailable storage should never break the app.
    return emptyProgress()
  }
}

export function saveProgress(progress) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  } catch {
    // Storage can be full or blocked (private mode); progress is simply not persisted.
  }
}

export function averagePercent(values) {
  if (values.length === 0) return 0
  const total = values.reduce((sum, value) => sum + value, 0)
  return Math.round(total / values.length)
}

export function overallProgress(progress, totals) {
  const moduleValues = totals.moduleIds.map((id) => progress.modules[id] ?? 0)
  const learning = averagePercent(moduleValues)

  const quizValues = Object.values(progress.quizzes).map((entry) => entry.percent ?? 0)
  const quizzes = totals.quizCategoryCount
    ? Math.round(
        quizValues.reduce((sum, value) => sum + value, 0) / totals.quizCategoryCount,
      )
    : 0

  const diagnostics = totals.scenarioCount
    ? Math.round((progress.diagnostics.length / totals.scenarioCount) * 100)
    : 0

  const wiring = totals.exerciseCount
    ? Math.round((progress.wiring.length / totals.exerciseCount) * 100)
    : 0

  // Learning modules carry the most weight, practice work the rest.
  const overall = Math.round(learning * 0.4 + quizzes * 0.2 + diagnostics * 0.2 + wiring * 0.2)

  return { learning, quizzes, diagnostics, wiring, overall }
}
