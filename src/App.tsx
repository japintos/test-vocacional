import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react'
import { AppHeader } from './components/AppHeader'
import { TestIntro } from './components/TestIntro'
import { QuestionCard } from './components/QuestionCard'
import { SituationalCard } from './components/SituationalCard'
import { ProgressBar } from './components/ProgressBar'
import { ResultsChart } from './components/ResultsChart'
import { ProfileSummary } from './components/ProfileSummary'
import { ProfileAnalysis } from './components/ProfileAnalysis'
import { DownloadPdfButton } from './components/DownloadPdfButton'
import { CareerSuggestion } from './components/CareerSuggestion'
import { SectionImage } from './components/SectionImage'
import { TestPhaseBanner } from './components/TestPhaseBanner'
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
    <div className="app-bg flex min-h-screen flex-col">
      <AppHeader screen={screen} onReset={resetTest} />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-8">
        <AnimatePresence mode="wait">
          {screen === 'intro' && <TestIntro key="intro" onStart={startTest} />}

          {screen === 'test' && currentQuestion && (
            <motion.div
              key={`question-${currentQuestion.id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto flex max-w-2xl flex-col py-8 sm:py-12"
            >
              <TestPhaseBanner question={currentQuestion} />

              <div className="mb-8">
                <ProgressBar
                  current={currentQuestionIndex + 1}
                  total={orderedQuestions.length}
                />
              </div>

              <AnimatePresence mode="wait">
                {currentQuestion.type === 'likert' ? (
                  <QuestionCard
                    key={currentQuestion.id}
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
                    key={currentQuestion.id}
                    question={currentQuestion}
                    selectedOptionId={
                      typeof currentAnswer === 'string' ? currentAnswer : undefined
                    }
                    onSelect={(optionId) => setAnswer(currentQuestion.id, optionId)}
                  />
                )}
              </AnimatePresence>

              <div className="test-nav flex gap-3">
                <button
                  onClick={prevQuestion}
                  disabled={currentQuestionIndex === 0}
                  className="btn btn-ghost flex-1 sm:flex-none sm:min-w-[140px]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Anterior
                </button>
                <motion.button
                  whileHover={canProceed ? { scale: 1.01 } : {}}
                  whileTap={canProceed ? { scale: 0.98 } : {}}
                  onClick={nextQuestion}
                  disabled={!canProceed}
                  className="btn btn-secondary flex-1 sm:flex-none sm:min-w-[180px]"
                >
                  {currentQuestionIndex === orderedQuestions.length - 1
                    ? 'Ver resultados'
                    : 'Siguiente'}
                  <ArrowRight className="h-4 w-4" />
                </motion.button>
              </div>
            </motion.div>
          )}

          {screen === 'results' && results && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="py-10 sm:py-14"
            >
              <div className="mb-10 overflow-hidden rounded-2xl ring-1 ring-line">
                <SectionImage
                  imageKey="results"
                  variant="banner"
                  priority
                  className="rounded-none ring-0"
                />
                <header className="relative -mt-16 bg-linear-to-t from-white via-white to-transparent px-6 pb-2 pt-8 sm:-mt-20 sm:px-8">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <span className="badge badge-red mb-4">Resultados listos</span>
                      <h2 className="section-title mb-3">Tu orientación vocacional</h2>
                      <p className="section-subtitle">
                        Perfil RIASEC con matching multidimensional contra 8 carreras del portal
                        académico.
                      </p>
                    </div>
                    <DownloadPdfButton results={results} />
                  </div>
                </header>
              </div>

              <ProfileSummary results={results} />

              <div className="mb-12">
                <ResultsChart riasec={results.riasec} categories={results.categories} />
              </div>

              <ProfileAnalysis results={results} />

              <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                  <p className="section-eyebrow mb-1">Recomendaciones</p>
                  <h3 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                    Top 5 carreras para vos
                  </h3>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {topMatches.map((match, index) => (
                  <CareerSuggestion
                    key={match.career.id}
                    match={match}
                    index={index}
                    isTopMatch={match.career.id === topMatchId}
                  />
                ))}
              </div>

              <div className="mt-12 flex justify-center border-t border-line pt-10">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={resetTest}
                  className="btn btn-outline"
                >
                  <RotateCcw className="h-4 w-4" />
                  Realizar test nuevamente
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="mt-auto border-t border-line/80 bg-white/50 backdrop-blur-sm">
        <div className="institutional-stripe opacity-60" />
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 sm:flex-row sm:px-8">
          <p className="text-xs font-medium text-ink-muted">
            Portal Académico de Misiones
          </p>
          <p className="text-xs text-ink-faint">
            Test Vocacional RIASEC · Modelo Holland
          </p>
        </div>
        <div className="mx-auto max-w-6xl px-4 pb-5 sm:px-8">
          <p className="text-center text-xs text-ink-faint sm:text-right">
            Desarrollado por Pintos Julio y Burgos Agustín ·{' '}
            <a
              href="https://www.webxpert.com.ar"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ink-muted underline-offset-2 hover:underline"
            >
              www.webxpert.com.ar
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
