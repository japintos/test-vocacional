import { motion } from 'framer-motion'

interface ProgressBarProps {
  current: number
  total: number
}

export function ProgressBar({ current, total }: ProgressBarProps) {
  const percentage = Math.round((current / total) * 100)
  const blocks = 5
  const filledBlocks = Math.ceil((current / total) * blocks)

  return (
    <div className="w-full">
      <div className="mb-3 flex items-end justify-between gap-4">
        <div>
          <p className="section-eyebrow mb-1">Progreso del test</p>
          <p className="font-display text-sm font-bold text-ink">
            Pregunta{' '}
            <span className="text-misiones-red">{current}</span>
            <span className="text-ink-faint"> / {total}</span>
          </p>
        </div>
        <p className="font-display text-2xl font-extrabold tracking-tight text-misiones-green">
          {percentage}
          <span className="text-base font-bold text-ink-faint">%</span>
        </p>
      </div>

      <div className="relative h-2 overflow-hidden rounded-full bg-line">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-linear-to-r from-misiones-red via-[#d4183d] to-misiones-green"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      <div className="mt-3 flex justify-between gap-1">
        {Array.from({ length: blocks }).map((_, i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
              i < filledBlocks ? 'bg-misiones-green/60' : 'bg-line'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
