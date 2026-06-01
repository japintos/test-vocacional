import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react'
import { TestIntro } from './components/TestIntro'
import { QuestionCard } from './components/QuestionCard'
import { SituationalCard } from './components/SituationalCard'
import { ProgressBar } from './components/ProgressBar'
import { ResultsChart } from './components/ResultsChart'
import { ProfileSummary } from './components/ProfileSummary'
import { CareerSuggestion } from './components/CareerSuggestion'
import { useTestStore } from './store/testStore'

function App() {
  const {
    screen,
    orderedQuestions,
    currentQuestionIndex,
    answers,
    results,
    startTest,
    setAnswer,
    nextQuestion,
    prevQuestion,
    resetTest,
  } = useTestStore()

  const currentQuestion = orderedQuestions[currentQuestionIndex]
  const currentAnswer = currentQuestion ? answers[currentQuestion.id] : undefined

  const canProceed =
    currentQuestion !== undefined &&
    (currentQuestion.type === 'likert'
      ? typeof currentAnswer === 'number'
      : typeof currentAnswer === 'string')

  const topMatches = results?.careerMatches.slice(0, 5) ?? []
  const topMatchId = topMatches[0]?.career.id

  return (
    <div className="min-h-screen bg-linear-to-b from-white via-misiones-cream to-green-50/50">
      <header className="border-b border-gray-100 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-misiones-red to-misiones-green">
              <span className="text-sm font-black text-white">M</span>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-misiones-green">
                Misiones
              </p>
              <p className="text-sm font-bold text-gray-800">Test Vocacional RIASEC</p>
            </div>
          </div>
          {screen !== 'intro' && (
            <button
              onClick={resetTest}
              className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-misiones-red"
            >
              <RotateCcw className="h-4 w-4" />
              <span className="hidden sm:inline">Reiniciar</span>
            </button>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 sm:px-6">
        <AnimatePresence mode="wait">
          {screen === 'intro' && <TestIntro key="intro" onStart={startTest} />}

          {screen === 'test' && currentQuestion && (
            <motion.div
              key={`question-${currentQuestion.id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex min-h-[calc(100vh-5rem)] flex-col items-center justify-center py-10"
            >
              <div className="mb-8 w-full max-w-2xl">
                <ProgressBar
                  current={currentQuestionIndex + 1}
                  total={orderedQuestions.length}
                />
              </div>

              {currentQuestion.type === 'likert' ? (
                <QuestionCard
                  questionText={currentQuestion.text}
                  category={currentQuestion.category}
                  iconName={currentQuestion.icon}
                  selectedValue={
                    typeof currentAnswer === 'number' ? currentAnswer : undefined
                  }
                  onSelect={(value) => setAnswer(currentQuestion.id, value)}
                />
              ) : (
                <SituationalCard
                  question={currentQuestion}
                  selectedOptionId={
                    typeof currentAnswer === 'string' ? currentAnswer : undefined
                  }
                  onSelect={(optionId) => setAnswer(currentQuestion.id, optionId)}
                />
              )}

              <div className="mt-8 flex w-full max-w-2xl gap-3">
                <button
                  onClick={prevQuestion}
                  disabled={currentQuestionIndex === 0}
                  className="flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-2xl border-2 border-gray-200 bg-white px-4 py-3 font-semibold text-gray-700 transition-colors hover:border-gray-300 disabled:cursor-not-allowed disabled:opacity-40 sm:flex-none sm:px-8"
                >
                  <ArrowLeft className="h-5 w-5" />
                  Anterior
                </button>
                <motion.button
                  whileHover={canProceed ? { scale: 1.02 } : {}}
                  whileTap={canProceed ? { scale: 0.98 } : {}}
                  onClick={nextQuestion}
                  disabled={!canProceed}
                  className="flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-2xl bg-misiones-green px-4 py-3 font-bold text-white shadow-lg shadow-misiones-green/25 transition-colors hover:bg-misiones-green-light disabled:cursor-not-allowed disabled:bg-gray-300 disabled:shadow-none sm:flex-none sm:px-8"
                >
                  {currentQuestionIndex === orderedQuestions.length - 1
                    ? 'Ver resultados'
                    : 'Siguiente'}
                  <ArrowRight className="h-5 w-5" />
                </motion.button>
              </div>
            </motion.div>
          )}

          {screen === 'results' && results && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="py-10"
            >
              <div className="mb-8 text-center">
                <motion.span
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mb-3 inline-block rounded-full bg-misiones-red/10 px-4 py-1.5 text-sm font-semibold text-misiones-red"
                >
                  Resultados listos
                </motion.span>
                <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                  Tu orientación vocacional
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-gray-600">
                  Perfil RIASEC con matching multidimensional contra 8 carreras del portal.
                </p>
              </div>

              <ProfileSummary results={results} />

              <div className="mb-10">
                <ResultsChart riasec={results.riasec} categories={results.categories} />
              </div>

              <h3 className="mb-6 text-xl font-bold text-gray-900">
                Top 5 carreras recomendadas
              </h3>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {topMatches.map((match, index) => (
                  <CareerSuggestion
                    key={match.career.id}
                    match={match}
                    index={index}
                    isTopMatch={match.career.id === topMatchId}
                  />
                ))}
              </div>

              <div className="mt-10 flex justify-center">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={resetTest}
                  className="inline-flex min-h-[52px] items-center gap-2 rounded-2xl border-2 border-misiones-red px-8 py-3 font-bold text-misiones-red transition-colors hover:bg-misiones-red hover:text-white"
                >
                  <RotateCcw className="h-5 w-5" />
                  Realizar test nuevamente
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="mt-auto border-t border-gray-100 bg-white/60 py-6 text-center text-sm text-gray-500">
        Portal Académico de Misiones · Test Vocacional RIASEC
      </footer>
    </div>
  )
}

export default App
