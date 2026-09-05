import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import SectionTitle from '../components/SectionTitle.jsx'
import QuizCard from '../components/QuizCard.jsx'
import QuizResult from '../components/QuizResult.jsx'
import Badge from '../components/Badge.jsx'
import { quizCategories, questionsForCategory } from '../data/quizQuestions.js'
import { useProgress } from '../context/ProgressContext.jsx'

export default function Quiz() {
  const { progress, recordQuiz } = useProgress()
  const [searchParams, setSearchParams] = useSearchParams()
  const requested = searchParams.get('category')

  const [categoryId, setCategoryId] = useState(
    quizCategories.some((item) => item.id === requested) ? requested : null,
  )
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const [correctCount, setCorrectCount] = useState(0)
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    if (requested && quizCategories.some((item) => item.id === requested)) {
      setCategoryId(requested)
    }
  }, [requested])

  const category = quizCategories.find((item) => item.id === categoryId) ?? null
  const questions = category ? questionsForCategory(category.id) : []

  const startCategory = (id) => {
    setCategoryId(id)
    setIndex(0)
    setSelected(null)
    setSubmitted(false)
    setCorrectCount(0)
    setFinished(false)
    setSearchParams({ category: id })
  }

  const backToCategories = () => {
    setCategoryId(null)
    setFinished(false)
    setSearchParams({})
  }

  const submitAnswer = () => {
    setSubmitted(true)
    if (selected === questions[index].answerIndex) {
      setCorrectCount((count) => count + 1)
    }
  }

  const nextQuestion = () => {
    if (index >= questions.length - 1) {
      const total = questions.length
      const percent = total ? Math.round((correctCount / total) * 100) : 0
      recordQuiz(category.id, { correct: correctCount, total, percent })
      setFinished(true)
      return
    }
    setIndex((value) => value + 1)
    setSelected(null)
    setSubmitted(false)
  }

  const retry = () => startCategory(category.id)

  if (!category) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <SectionTitle
          eyebrow="Quiz"
          title="Choose a quiz category"
          description="Each quiz gives feedback after every answer and a recommendation at the end. Your best result is saved in this browser."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {quizCategories.map((item) => {
            const previous = progress.quizzes[item.id]
            return (
              <article
                key={item.id}
                className="flex h-full flex-col rounded-2xl border border-white/10 bg-navy-800/70 p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-lg font-bold text-white">{item.name}</h2>
                  {previous ? <Badge tone="Beginner">{previous.percent}%</Badge> : null}
                </div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
                <p className="mt-3 text-xs text-slate-400">
                  {questionsForCategory(item.id).length} questions
                </p>
                <button
                  type="button"
                  onClick={() => startCategory(item.id)}
                  className="mt-5 w-full rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-spark-400 hover:text-spark-400"
                >
                  {previous ? 'Take it again' : 'Start quiz'}
                </button>
              </article>
            )
          })}
        </div>
      </div>
    )
  }

  if (questions.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <p className="rounded-2xl border border-white/10 bg-navy-800/70 p-8 text-sm text-slate-300">
          This quiz has no questions yet. Please choose another category.
        </p>
        <button
          type="button"
          onClick={backToCategories}
          className="mt-6 text-sm font-semibold text-spark-400"
        >
          Back to quiz categories
        </button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
      <SectionTitle eyebrow="Quiz" title={`${category.name} quiz`} />
      <div className="mt-8">
        {finished ? (
          <QuizResult
            category={category}
            correct={correctCount}
            total={questions.length}
            onRetry={retry}
            onChangeCategory={backToCategories}
          />
        ) : (
          <QuizCard
            question={questions[index]}
            questionNumber={index + 1}
            total={questions.length}
            selectedIndex={selected}
            submitted={submitted}
            onSelect={setSelected}
            onSubmit={submitAnswer}
            onNext={nextQuestion}
            isLast={index === questions.length - 1}
          />
        )}
      </div>

      {!finished ? (
        <button
          type="button"
          onClick={backToCategories}
          className="mt-6 text-sm font-semibold text-slate-400 hover:text-spark-400"
        >
          Leave this quiz and choose another category
        </button>
      ) : null}
    </div>
  )
}
