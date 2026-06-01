import { motion } from 'framer-motion'
import { CATEGORY_LABELS, type Question, type QuestionCategory } from '../types'
import { categoryToImageKey, imageAlt } from '../data/images'
import { SectionImage } from './SectionImage'

interface TestPhaseBannerProps {
  question: Question
}

const categoryBadgeClass: Record<QuestionCategory, string> = {
  intereses: 'badge-red',
  habilidades: 'badge-green',
  valores: 'badge-neutral',
}

export function TestPhaseBanner({ question }: TestPhaseBannerProps) {
  const imageKey =
    question.type === 'likert'
      ? categoryToImageKey(question.category)
      : 'escenario'

  const label =
    question.type === 'likert'
      ? CATEGORY_LABELS[question.category]
      : 'Escenario práctico'

  const badgeClass =
    question.type === 'likert' ? categoryBadgeClass[question.category] : 'badge-neutral'

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-6 overflow-hidden rounded-2xl ring-1 ring-line"
    >
      <SectionImage
        imageKey={imageKey}
        alt={imageAlt[imageKey]}
        variant="compact"
        className="rounded-none ring-0"
      />
      <div className="flex items-center justify-between gap-3 border-t border-line bg-white/90 px-4 py-2.5 backdrop-blur-sm">
        <span className={`badge ${badgeClass}`}>{label}</span>
        <span className="text-xs font-medium text-ink-faint">Sección del test</span>
      </div>
    </motion.div>
  )
}
