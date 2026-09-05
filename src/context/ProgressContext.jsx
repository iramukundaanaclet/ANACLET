import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { emptyProgress, loadProgress, saveProgress } from '../utils/progress.js'

const ProgressContext = createContext(null)

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState(() => loadProgress())

  useEffect(() => {
    saveProgress(progress)
  }, [progress])

  const setModuleProgress = useCallback((moduleId, percent) => {
    setProgress((prev) => {
      const current = prev.modules[moduleId] ?? 0
      const next = Math.max(current, Math.min(100, Math.round(percent)))
      if (next === current) return prev
      return { ...prev, modules: { ...prev.modules, [moduleId]: next } }
    })
  }, [])

  const recordQuiz = useCallback((categoryId, result) => {
    setProgress((prev) => ({
      ...prev,
      quizzes: {
        ...prev.quizzes,
        [categoryId]: {
          correct: result.correct,
          total: result.total,
          percent: result.percent,
          takenAt: new Date().toISOString(),
        },
      },
    }))
  }, [])

  const completeScenario = useCallback((scenarioId) => {
    setProgress((prev) =>
      prev.diagnostics.includes(scenarioId)
        ? prev
        : { ...prev, diagnostics: [...prev.diagnostics, scenarioId] },
    )
  }, [])

  const completeWiringExercise = useCallback((exerciseId) => {
    setProgress((prev) =>
      prev.wiring.includes(exerciseId)
        ? prev
        : { ...prev, wiring: [...prev.wiring, exerciseId] },
    )
  }, [])

  const resetProgress = useCallback(() => setProgress(emptyProgress()), [])

  const value = useMemo(
    () => ({
      progress,
      setModuleProgress,
      recordQuiz,
      completeScenario,
      completeWiringExercise,
      resetProgress,
    }),
    [progress, setModuleProgress, recordQuiz, completeScenario, completeWiringExercise, resetProgress],
  )

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  const context = useContext(ProgressContext)
  if (!context) {
    throw new Error('useProgress must be used inside a ProgressProvider')
  }
  return context
}
