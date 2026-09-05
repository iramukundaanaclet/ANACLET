import Badge from './Badge.jsx'
import Button from './Button.jsx'
import ProgressBar from './ProgressBar.jsx'

const typeLabels = {
  multiple: 'Multiple choice',
  truefalse: 'True or false',
  component: 'Identify the component',
  fault: 'Identify the fault',
}

export default function QuizCard({
  question,
  questionNumber,
  total,
  selectedIndex,
  submitted,
  onSelect,
  onSubmit,
  onNext,
  isLast,
}) {
  const isCorrect = selectedIndex === question.answerIndex

  return (
    <section className="rounded-2xl border border-white/10 bg-navy-800/70 p-6" aria-live="polite">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Badge>{typeLabels[question.type] ?? 'Question'}</Badge>
        <span className="text-sm text-slate-400">
          Question {questionNumber} of {total}
        </span>
      </div>

      <div className="mt-4">
        <ProgressBar value={((questionNumber - 1) / total) * 100} showValue={false} size="sm" />
      </div>

      <h2 className="mt-5 text-xl font-bold text-white">{question.question}</h2>

      <fieldset className="mt-5">
        <legend className="sr-only">Answer options</legend>
        <div className="space-y-2">
          {question.options.map((option, index) => {
            const selected = selectedIndex === index
            const correctOption = submitted && index === question.answerIndex
            const wrongChoice = submitted && selected && index !== question.answerIndex

            let tone = 'border-white/15 hover:border-spark-400/60'
            if (correctOption) tone = 'border-emerald-400 bg-emerald-400/10'
            else if (wrongChoice) tone = 'border-red-400 bg-red-400/10'
            else if (selected) tone = 'border-spark-400 bg-spark-500/10'

            return (
              <label
                key={option}
                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm text-slate-200 transition-colors ${tone}`}
              >
                <input
                  type="radio"
                  name={`question-${question.id}`}
                  value={index}
                  checked={selected}
                  disabled={submitted}
                  onChange={() => onSelect(index)}
                  className="mt-0.5 h-4 w-4 accent-[#12b3ee]"
                />
                <span>
                  {option}
                  {correctOption ? (
                    <span className="ml-2 font-semibold text-emerald-300">Correct answer</span>
                  ) : null}
                  {wrongChoice ? (
                    <span className="ml-2 font-semibold text-red-300">Your answer</span>
                  ) : null}
                </span>
              </label>
            )
          })}
        </div>
      </fieldset>

      {submitted ? (
        <div
          className={`mt-5 rounded-xl border p-4 text-sm ${
            isCorrect
              ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-200'
              : 'border-red-400/40 bg-red-400/10 text-red-200'
          }`}
        >
          <p className="font-semibold">{isCorrect ? 'Correct!' : 'Not quite.'}</p>
          <p className="mt-1 text-slate-200">{question.explanation}</p>
        </div>
      ) : null}

      <div className="mt-6 flex flex-wrap gap-3">
        {submitted ? (
          <Button onClick={onNext}>{isLast ? 'See my score' : 'Next question'}</Button>
        ) : (
          <Button onClick={onSubmit} disabled={selectedIndex === null}>
            Check Answer
          </Button>
        )}
      </div>
    </section>
  )
}
