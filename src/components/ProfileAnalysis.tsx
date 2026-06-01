import { motion } from 'framer-motion'
import { BookOpen, TrendingUp } from 'lucide-react'
import type { TestResults } from '../types'
import { buildProfileAnalysis } from '../utils/profileAnalysis'
import { SectionImage } from './SectionImage'

interface ProfileAnalysisProps {
  results: TestResults
}

export function ProfileAnalysis({ results }: ProfileAnalysisProps) {
  const analysis = buildProfileAnalysis(results)

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.12 }}
      className="card-elevated mb-10 overflow-hidden"
    >
      <SectionImage
        imageKey="analysis"
        variant="banner"
        className="rounded-none ring-0"
      />
      <div className="relative border-b border-line bg-linear-to-t from-white via-white/95 to-transparent px-6 py-5 sm:px-8">
        <span className="badge badge-green mb-3">
          <BookOpen className="h-3 w-3" />
          Interpretación
        </span>
        <h3 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
          Análisis de tu perfil
        </h3>
      </div>

      <div className="space-y-5 p-6 sm:p-8">
        <div className="rounded-xl bg-surface-muted p-5 ring-1 ring-line">
          <div className="mb-2 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-misiones-green" />
            <p className="font-display text-sm font-bold text-ink">{analysis.headline}</p>
          </div>
          <p className="text-sm leading-relaxed text-ink-secondary">{analysis.summary}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <AnalysisBlock title="Dimensión dominante" text={analysis.dominantInsight} />
          <AnalysisBlock title="Dimensión secundaria" text={analysis.secondaryInsight} />
        </div>

        <AnalysisBlock title="Mejor carrera compatible" text={analysis.careerInsight} accent />

        <p className="rounded-xl border border-line bg-white px-4 py-3 text-sm leading-relaxed text-ink-muted">
          {analysis.confidenceNote}
        </p>
      </div>
    </motion.section>
  )
}

function AnalysisBlock({
  title,
  text,
  accent = false,
}: {
  title: string
  text: string
  accent?: boolean
}) {
  return (
    <div
      className={`rounded-xl p-4 ring-1 ${
        accent
          ? 'bg-linear-to-br from-misiones-green-soft/80 to-white ring-misiones-green/20'
          : 'bg-white ring-line'
      }`}
    >
      <p className="section-eyebrow mb-2">{title}</p>
      <p className="text-sm leading-relaxed text-ink-secondary">{text}</p>
    </div>
  )
}
