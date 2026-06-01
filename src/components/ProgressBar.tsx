import { motion } from 'framer-motion'

interface ProgressBarProps {
  current: number
  total: number
}

export function ProgressBar({ current, total }: ProgressBarProps) {
  const percentage = Math.round((current / total) * 100)

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between text-sm font-medium">
        <span className="text-gray-600">
          Pregunta {current} de {total}
        </span>
        <span className="text-misiones-green">{percentage}%</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-gray-200">
        <motion.div
          className="h-full rounded-full bg-linear-to-r from-misiones-red to-misiones-green"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}
