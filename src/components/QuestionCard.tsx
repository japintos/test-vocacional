import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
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
import { categoryToImageKey } from '../data/images'
import { LIKERT_LABELS, CATEGORY_LABELS, type QuestionCategory } from '../types'
import { SectionImage } from './SectionImage'

const iconMap: Record<string, LucideIcon> = {
  Brain, Heart, Palette, Calculator, MessageCircle, Lightbulb, Target, Users,
  Sparkles, Wrench, Hammer, HardHat, Trees, Microscope, BookOpen, FlaskConical,
  Paintbrush, HandHeart, TrendingUp, Megaphone, Award, ClipboardList, FileText,
  Shield, CheckCircle,
}

const categoryAccent: Record<QuestionCategory, string> = {
  intereses: 'card-accent-red',
  habilidades: 'card-accent-green',
  valores: 'card-accent-purple',
}

const categoryBadge: Record<QuestionCategory, string> = {
  intereses: 'badge-red',
  habilidades: 'badge-green',
  valores: 'badge-neutral',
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
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`card-elevated card-accent-top ${categoryAccent[category]} w-full max-w-2xl overflow-hidden`}
    >
      <SectionImage
        imageKey={categoryToImageKey(category)}
        variant="card"
        className="rounded-none ring-0"
      />

      <div className="p-6 sm:p-8">
      <header className="mb-7 flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-surface-muted ring-1 ring-line">
          <Icon className="h-5 w-5 text-misiones-red" strokeWidth={2.25} />
        </div>
        <div className="min-w-0 flex-1">
          <span className={`badge ${categoryBadge[category]} mb-3`}>
            {CATEGORY_LABELS[category]}
          </span>
          <h2 className="font-display text-xl font-bold leading-snug tracking-tight text-ink sm:text-2xl">
            {questionText}
          </h2>
        </div>
      </header>

      <div className="mb-5 border-t border-line pt-5">
        <p className="text-sm font-medium text-ink-muted">
          ¿Qué tan de acuerdo estás con esta afirmación?
        </p>
      </div>

      <div className="likert-grid" role="group" aria-label="Escala Likert">
        {LIKERT_LABELS.map((label, index) => {
          const value = index + 1
          const isSelected = selectedValue === value

          return (
            <motion.button
              key={value}
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelect(value)}
              className={`likert-option ${isSelected ? 'selected' : ''}`}
              aria-pressed={isSelected}
              aria-label={`${label} de acuerdo, opción ${value}`}
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-display text-sm font-extrabold sm:h-9 sm:w-9 ${
                  isSelected
                    ? 'bg-white/20 text-white'
                    : 'bg-white text-misiones-red ring-1 ring-line'
                }`}
              >
                {value}
              </span>
              <span
                className={`font-display text-sm font-semibold sm:text-xs sm:leading-tight ${
                  isSelected ? 'text-white' : 'text-ink-secondary'
                }`}
              >
                {label}
              </span>
            </motion.button>
          )
        })}
      </div>

      {selectedValue !== undefined && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-5 flex items-center justify-center gap-2 text-sm font-semibold text-misiones-green"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-misiones-green-soft">
            <Check className="h-3 w-3" />
          </span>
          Respuesta registrada
        </motion.div>
      )}
      </div>
    </motion.article>
  )
}
