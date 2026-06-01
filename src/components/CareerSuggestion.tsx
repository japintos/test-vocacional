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
  type LucideIcon,
} from 'lucide-react'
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

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className={`relative overflow-hidden rounded-2xl border bg-white p-6 shadow-lg transition-shadow hover:shadow-xl ${
        isTopMatch ? 'border-misiones-green ring-2 ring-misiones-green/20' : 'border-gray-100'
      }`}
    >
      {isTopMatch && (
        <span className="absolute right-4 top-4 rounded-full bg-misiones-green px-3 py-1 text-xs font-bold text-white">
          Mejor match
        </span>
      )}

      <div className="mb-4 flex items-center gap-4">
        <div
          className="flex h-14 w-14 items-center justify-center rounded-2xl"
          style={{ backgroundColor: `${career.color}15` }}
        >
          <Icon className="h-7 w-7" style={{ color: career.color }} />
        </div>
        <div>
          <h4 className="text-xl font-bold text-gray-900">{career.name}</h4>
          <p className="text-xs font-medium text-gray-500">{career.field}</p>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-2xl font-extrabold" style={{ color: career.color }}>
          {matchPct}%
        </p>
        <p className="text-xs font-medium text-gray-500">
          Rango estimado: {matchMin}% – {matchMax}%
        </p>
      </div>

      <p className="mb-5 text-sm leading-relaxed text-gray-600">{career.description}</p>

      <div className="mb-5 h-2 overflow-hidden rounded-full bg-gray-100">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${matchPct}%` }}
          transition={{ delay: index * 0.1 + 0.3, duration: 0.6 }}
          className="h-full rounded-full"
          style={{ backgroundColor: career.color }}
        />
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() =>
          window.open(
            `https://www.unam.edu.ar/carreras/${career.id}`,
            '_blank',
            'noopener,noreferrer',
          )
        }
        className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-3 text-sm font-bold text-gray-800 transition-colors hover:border-misiones-green hover:bg-misiones-green/5 hover:text-misiones-green focus:outline-none focus-visible:ring-4 focus-visible:ring-misiones-green/30"
      >
        Ver más
        <ExternalLink className="h-4 w-4" />
      </motion.button>
    </motion.div>
  )
}
