import { motion } from 'framer-motion'
import { Check, GitBranch, Compass, Building2, type LucideIcon } from 'lucide-react'
import type { SituationalQuestion } from '../types'
import { SectionImage } from './SectionImage'

const iconMap: Record<string, LucideIcon> = {
  GitBranch,
  Compass,
  Building2,
}

interface SituationalCardProps {
  question: SituationalQuestion
  selectedOptionId?: string
  onSelect: (optionId: string) => void
}

export function SituationalCard({
  question,
  selectedOptionId,
  onSelect,
}: SituationalCardProps) {
  const Icon = iconMap[question.icon] ?? GitBranch

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="card-elevated card-accent-top card-accent-purple w-full max-w-2xl overflow-hidden"
    >
      <SectionImage
        imageKey="escenario"
        variant="card"
        className="rounded-none ring-0"
      />

      <div className="p-6 sm:p-8">
      <header className="mb-7 flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-50 ring-1 ring-purple-100">
          <Icon className="h-5 w-5 text-purple-600" strokeWidth={2.25} />
        </div>
        <div className="min-w-0 flex-1">
          <span className="badge badge-neutral mb-3 !border-purple-200 !bg-purple-50 !text-purple-700">
            Escenario
          </span>
          <h2 className="font-display text-xl font-bold leading-snug tracking-tight text-ink sm:text-2xl">
            {question.text}
          </h2>
        </div>
      </header>

      <div className="mb-5 border-t border-line pt-5">
        <p className="text-sm font-medium text-ink-muted">
          Elegí la opción que más se acerque a vos:
        </p>
      </div>

      <div className="flex flex-col gap-2.5" role="radiogroup">
        {question.options.map((option, index) => {
          const isSelected = selectedOptionId === option.id
          const letter = String.fromCharCode(65 + index)

          return (
            <motion.button
              key={option.id}
              type="button"
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelect(option.id)}
              className={`group flex min-h-[3.5rem] items-center gap-3.5 rounded-xl border-[1.5px] px-4 py-3.5 text-left transition-all duration-180 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-misiones-green/25 ${
                isSelected
                  ? 'border-misiones-green bg-misiones-green-soft shadow-sm'
                  : 'border-line bg-surface-muted hover:border-misiones-green/30 hover:bg-white'
              }`}
              aria-pressed={isSelected}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-display text-sm font-extrabold transition-colors ${
                  isSelected
                    ? 'bg-misiones-green text-white shadow-sm'
                    : 'bg-white text-misiones-red ring-1 ring-line group-hover:ring-misiones-green/20'
                }`}
              >
                {letter}
              </span>
              <span
                className={`text-sm font-semibold leading-snug sm:text-[0.9375rem] ${
                  isSelected ? 'text-misiones-green' : 'text-ink-secondary'
                }`}
              >
                {option.text}
              </span>
            </motion.button>
          )
        })}
      </div>

      {selectedOptionId && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-5 flex items-center justify-center gap-2 text-sm font-semibold text-misiones-green"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-misiones-green-soft">
            <Check className="h-3 w-3" />
          </span>
          Opción seleccionada
        </motion.div>
      )}
      </div>
    </motion.article>
  )
}
