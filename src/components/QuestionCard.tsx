import { motion } from 'framer-motion'
import {
  Brain,
  Heart,
  Palette,
  Calculator,
  MessageCircle,
  Lightbulb,
  Target,
  Users,
  Sparkles,
  Wrench,
  Hammer,
  HardHat,
  Trees,
  Microscope,
  BookOpen,
  FlaskConical,
  Paintbrush,
  HandHeart,
  TrendingUp,
  Megaphone,
  Award,
  ClipboardList,
  FileText,
  Shield,
  CheckCircle,
  type LucideIcon,
} from 'lucide-react'
import { LIKERT_LABELS, CATEGORY_LABELS, type QuestionCategory } from '../types'

const iconMap: Record<string, LucideIcon> = {
  Brain,
  Heart,
  Palette,
  Calculator,
  MessageCircle,
  Lightbulb,
  Target,
  Users,
  Sparkles,
  Wrench,
  Hammer,
  HardHat,
  Trees,
  Microscope,
  BookOpen,
  FlaskConical,
  Paintbrush,
  HandHeart,
  TrendingUp,
  Megaphone,
  Award,
  ClipboardList,
  FileText,
  Shield,
  CheckCircle,
}

const categoryColors: Record<QuestionCategory, string> = {
  intereses: 'bg-misiones-red/10 text-misiones-red border-misiones-red/20',
  habilidades: 'bg-misiones-green/10 text-misiones-green border-misiones-green/20',
  valores: 'bg-blue-50 text-blue-700 border-blue-200',
}

interface QuestionCardProps {
  questionText: string
  category: QuestionCategory
  iconName: string
  selectedValue?: number
  onSelect: (value: number) => void
}

export function QuestionCard({
  questionText,
  category,
  iconName,
  selectedValue,
  onSelect,
}: QuestionCardProps) {
  const Icon = iconMap[iconName] ?? Brain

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
          <span
            className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide ${categoryColors[category]}`}
          >
            {CATEGORY_LABELS[category]}
          </span>
          <h2 className="mt-3 text-xl font-bold leading-snug text-gray-900 sm:text-2xl">
            {questionText}
          </h2>
        </div>
      </div>

      <p className="mb-4 text-sm font-medium text-gray-500">
        ¿Qué tan de acuerdo estás con esta afirmación?
      </p>

      <div className="grid grid-cols-5 gap-2 sm:gap-3">
        {LIKERT_LABELS.map((label, index) => {
          const value = index + 1
          const isSelected = selectedValue === value

          return (
            <motion.button
              key={value}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onSelect(value)}
              className={`flex min-h-[72px] flex-col items-center justify-center gap-1.5 rounded-2xl border-2 px-1 py-3 text-center transition-all focus:outline-none focus-visible:ring-4 focus-visible:ring-misiones-green/30 sm:min-h-[80px] ${
                isSelected
                  ? 'border-misiones-green bg-misiones-green text-white shadow-lg shadow-misiones-green/25'
                  : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-misiones-green/40 hover:bg-misiones-green/5'
              }`}
              aria-pressed={isSelected}
              aria-label={`${label} de acuerdo`}
            >
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold sm:h-9 sm:w-9 sm:text-base ${
                  isSelected ? 'bg-white/20' : 'bg-white text-misiones-red'
                }`}
              >
                {value}
              </span>
              <span className="text-[10px] font-semibold leading-tight sm:text-xs">
                {label}
              </span>
            </motion.button>
          )
        })}
      </div>

      {selectedValue !== undefined && (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 text-center text-sm font-medium text-misiones-green"
        >
          ✓ Respuesta registrada
        </motion.p>
      )}
    </motion.div>
  )
}
