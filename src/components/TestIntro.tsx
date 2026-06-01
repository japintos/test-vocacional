import { motion } from 'framer-motion'
import {
  ArrowRight,
  Clock,
  Layers,
  Sparkles,
  Target,
} from 'lucide-react'
import { preloadTestImages } from '../data/images'
import { SectionImage } from './SectionImage'

interface TestIntroProps {
  onStart: () => void
}

const features = [
  { icon: Layers, label: '39 preguntas', sub: 'Likert + escenarios' },
  { icon: Target, label: 'Modelo RIASEC', sub: '6 dimensiones Holland' },
  { icon: Clock, label: '~12 minutos', sub: 'Resultados al instante' },
]

export function TestIntro({ onStart }: TestIntroProps) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      className="relative px-4 py-14 sm:px-0 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        {/* Copy column */}
        <div className="order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <span className="badge badge-green mb-5">
              <Sparkles className="h-3 w-3" />
              Misiones · Orientación vocacional
            </span>

            <h1 className="section-title mb-5">
              Descubre tu{' '}
              <span className="bg-linear-to-r from-misiones-red via-[#e8324a] to-misiones-green bg-clip-text text-transparent">
                vocación
              </span>
            </h1>

            <p className="section-subtitle mb-8">
              Test interactivo basado en el modelo Holland (RIASEC). Evaluamos tus
              intereses, habilidades y valores para recomendarte carreras con mayor
              precisión.
            </p>

            <div className="mb-10 grid gap-3 sm:grid-cols-3">
              {features.map(({ icon: Icon, label, sub }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.08 }}
                  className="card flex items-start gap-3 p-4"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-misiones-green-soft">
                    <Icon className="h-4 w-4 text-misiones-green" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-ink">{label}</p>
                    <p className="text-xs text-ink-muted">{sub}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.button
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
          onClick={() => {
            preloadTestImages()
            onStart()
          }}
          className="btn btn-primary w-full sm:w-auto sm:min-w-[240px] !min-h-[3.5rem] !text-base"
        >
              Comenzar Test
              <ArrowRight className="h-5 w-5" />
            </motion.button>

            <p className="mt-5 text-xs leading-relaxed text-ink-faint">
              Gratuito · Sin registro · Orientación, no diagnóstico definitivo
            </p>
          </motion.div>
        </div>

        {/* Visual column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, type: 'spring', stiffness: 120 }}
          className="order-1 lg:order-2"
        >
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="absolute -inset-4 rounded-[2rem] bg-linear-to-br from-misiones-red/10 via-transparent to-misiones-green/10 blur-2xl" />
            <div className="card-elevated relative overflow-hidden">
              <SectionImage
                imageKey="intro"
                variant="hero"
                priority
                className="rounded-none rounded-t-[1.65rem] ring-0"
              />

              <div className="relative p-6 sm:p-8">
              <div className="relative grid grid-cols-3 gap-2 border-t border-line pt-6">
                {(['R', 'I', 'A'] as const).map((code, i) => (
                  <div key={code} className="text-center">
                    <p
                      className="font-display text-xl font-extrabold"
                      style={{
                        color: ['#b45309', '#c8102e', '#7c3aed'][i],
                      }}
                    >
                      {code}
                    </p>
                    <p className="text-[10px] font-medium text-ink-faint">
                      {['Realista', 'Investigador', 'Artístico'][i]}
                    </p>
                  </div>
                ))}
              </div>
              <p className="relative mt-3 text-center text-xs text-ink-muted">
                + Social · Emprendedor · Convencional
              </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  )
}
