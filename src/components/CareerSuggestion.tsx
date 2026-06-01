import { motion } from 'framer-motion'
import {
  Cog,
  HeartHandshake,
  PenTool,
  Stethoscope,
  Briefcase,
  GraduationCap,
  Scale,
  Calculator,
  ExternalLink,
  Trophy,
  type LucideIcon,
} from 'lucide-react'
import { SectionImage } from './SectionImage'
import type { CareerMatch } from '../types'

const iconMap: Record<string, LucideIcon> = {
  Cog,
  HeartHandshake,
  PenTool,
  Stethoscope,
  Briefcase,
  GraduationCap,
  Scale,
  Calculator,
}

interface CareerSuggestionProps {
  match: CareerMatch
  index: number
  isTopMatch?: boolean
}

export function CareerSuggestion({ match, index, isTopMatch = false }: CareerSuggestionProps) {
  const { career, match: matchPct, matchMin, matchMax } = match
  const Icon = iconMap[career.icon] ?? Cog
  const rank = index + 1

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden rounded-2xl border bg-white transition-shadow duration-300 hover:shadow-md ${
        isTopMatch
          ? 'col-span-full border-misiones-green/40 bg-linear-to-br from-white to-misiones-green-soft/30 shadow-md ring-1 ring-misiones-green/20 lg:col-span-2'
          : 'border-line shadow-sm'
      }`}
    >
      {isTopMatch && (
        <>
          <div className="absolute inset-x-0 top-0 z-10 h-1 bg-linear-to-r from-misiones-red via-misiones-green to-misiones-red" />
          <SectionImage
            imageKey="results"
            variant="compact"
            className="rounded-none ring-0"
          />
        </>
      )}

      <div className={`p-6 ${isTopMatch ? 'sm:p-8' : ''}`}>
        <div className="mb-5 flex items-start justify-between gap-3">
          <div className="flex items-start gap-3.5">
            <span
              className="rank-badge text-white"
              style={{
                backgroundColor: isTopMatch ? '#00843d' : '#6b7f74',
              }}
            >
              {rank}
            </span>
            <div
              className="flex h-12 w-12 items-center justify-center rounded-xl ring-1 ring-black/5"
              style={{ backgroundColor: `${career.color}12` }}
            >
              <Icon className="h-6 w-6" style={{ color: career.color }} strokeWidth={2} />
            </div>
            <div>
              <h4 className="font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
                {career.name}
              </h4>
              <p className="text-xs font-medium text-ink-muted">{career.field}</p>
            </div>
          </div>

          {isTopMatch && (
            <span className="badge badge-green shrink-0">
              <Trophy className="h-3 w-3" />
              Mejor match
            </span>
          )}
        </div>

        <div className={`mb-5 ${isTopMatch ? 'flex flex-wrap items-end gap-6' : ''}`}>
          <div>
            <p
              className={`font-display font-extrabold tracking-tight ${
                isTopMatch ? 'text-5xl' : 'text-3xl'
              }`}
              style={{ color: career.color }}
            >
              {matchPct}
              <span className={`font-bold text-ink-faint ${isTopMatch ? 'text-2xl' : 'text-lg'}`}>
                %
              </span>
            </p>
            <p className="mt-0.5 text-xs font-medium text-ink-muted">
              Rango: {matchMin}% – {matchMax}%
            </p>
          </div>

          {isTopMatch && (
            <p className="max-w-md text-sm leading-relaxed text-ink-secondary">
              {career.description}
            </p>
          )}
        </div>

        {!isTopMatch && (
          <p className="mb-5 text-sm leading-relaxed text-ink-muted">{career.description}</p>
        )}

        <div className="mb-5 h-1.5 overflow-hidden rounded-full bg-line">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${matchPct}%` }}
            transition={{ delay: index * 0.08 + 0.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="h-full rounded-full"
            style={{ backgroundColor: career.color }}
          />
        </div>

        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          onClick={() =>
            window.open(
              `https://www.unam.edu.ar/carreras/${career.id}`,
              '_blank',
              'noopener,noreferrer',
            )
          }
          className="btn btn-ghost w-full !min-h-11 !text-sm"
        >
          Ver más sobre esta carrera
          <ExternalLink className="h-4 w-4" />
        </motion.button>
      </div>
    </motion.article>
  )
}
