import { motion } from 'framer-motion'
import {
  GitBranch,
  Compass,
  Building2,
  type LucideIcon,
} from 'lucide-react'
import type { SituationalQuestion } from '../types'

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
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.35 }}
      className="w-full max-w-2xl rounded-3xl border border-gray-100 bg-white p-6 shadow-xl shadow-gray-200/60 sm:p-8"
    >
      <div className="mb-6 flex items-start gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-misiones-red/15 to-misiones-green/15">
          <Icon className="h-7 w-7 text-misiones-red" />
        </div>
        <div>
          <span className="inline-block rounded-full border border-purple-200 bg-purple-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-purple-700">
            Escenario
          </span>
          <h2 className="mt-3 text-xl font-bold leading-snug text-gray-900 sm:text-2xl">
            {question.text}
          </h2>
        </div>
      </div>

      <p className="mb-4 text-sm font-medium text-gray-500">
        Elegí la opción que más se acerque a vos:
      </p>

      <div className="flex flex-col gap-3">
        {question.options.map((option) => {
          const isSelected = selectedOptionId === option.id

          return (
            <motion.button
              key={option.id}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelect(option.id)}
              className={`flex min-h-[56px] items-center gap-3 rounded-2xl border-2 px-4 py-3.5 text-left transition-all focus:outline-none focus-visible:ring-4 focus-visible:ring-misiones-green/30 ${
                isSelected
                  ? 'border-misiones-green bg-misiones-green/10 shadow-md'
                  : 'border-gray-200 bg-gray-50 hover:border-misiones-green/40 hover:bg-white'
              }`}
              aria-pressed={isSelected}
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                  isSelected
                    ? 'bg-misiones-green text-white'
                    : 'bg-white text-misiones-red ring-1 ring-gray-200'
                }`}
              >
                {option.id.slice(-1).toUpperCase()}
              </span>
              <span
                className={`text-sm font-semibold sm:text-base ${
                  isSelected ? 'text-misiones-green' : 'text-gray-800'
                }`}
              >
                {option.text}
              </span>
            </motion.button>
          )
        })}
      </div>

      {selectedOptionId && (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 text-center text-sm font-medium text-misiones-green"
        >
          ✓ Opción seleccionada
        </motion.p>
      )}
    </motion.div>
  )
}
