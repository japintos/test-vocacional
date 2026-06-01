import { motion } from 'framer-motion'
import { GraduationCap, ArrowRight } from 'lucide-react'

interface TestIntroProps {
  onStart: () => void
}

export function TestIntro({ onStart }: TestIntroProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.5 }}
      className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-4 py-12"
    >
      <div className="w-full max-w-2xl text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="mx-auto mb-8 flex h-48 w-48 items-center justify-center rounded-full bg-linear-to-br from-misiones-red/10 via-white to-misiones-green/10 shadow-lg sm:h-56 sm:w-56"
        >
          <StudentIllustration />
        </motion.div>

        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-3 inline-block rounded-full bg-misiones-green/10 px-4 py-1.5 text-sm font-semibold text-misiones-green"
        >
          Portal Académico de Misiones
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mb-4 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl"
        >
          Descubre tu{' '}
          <span className="bg-linear-to-r from-misiones-red to-misiones-green bg-clip-text text-transparent">
            vocación
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="mx-auto mb-10 max-w-lg text-lg leading-relaxed text-gray-600"
        >
          Test basado en el modelo RIASEC (Holland): 39 preguntas sobre intereses,
          habilidades y valores para orientarte con mayor precisión.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onStart}
          className="inline-flex min-h-[56px] min-w-[220px] items-center justify-center gap-3 rounded-2xl bg-misiones-red px-8 py-4 text-lg font-bold text-white shadow-lg shadow-misiones-red/30 transition-colors hover:bg-misiones-red-dark focus:outline-none focus-visible:ring-4 focus-visible:ring-misiones-red/40"
        >
          Comenzar Test
          <ArrowRight className="h-5 w-5" />
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65 }}
          className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-500"
        >
          <GraduationCap className="h-4 w-4 text-misiones-green" />
          39 preguntas · ~12 minutos
        </motion.p>
      </div>
    </motion.div>
  )
}

function StudentIllustration() {
  return (
    <svg
      viewBox="0 0 200 200"
      className="h-36 w-36 sm:h-44 sm:w-44"
      aria-hidden="true"
    >
      <circle cx="100" cy="100" r="90" fill="#f0fdf4" />
      <ellipse cx="100" cy="175" rx="55" ry="8" fill="#e5e7eb" />

      <g transform="translate(35, 55)">
        <circle cx="30" cy="25" r="18" fill="#fcd34d" />
        <rect x="12" y="42" width="36" height="50" rx="8" fill="#c8102e" />
        <rect x="8" y="55" width="12" height="30" rx="4" fill="#fcd34d" />
        <rect x="40" y="55" width="12" height="30" rx="4" fill="#fcd34d" />
        <rect x="18" y="88" width="10" height="28" rx="4" fill="#374151" />
        <rect x="32" y="88" width="10" height="28" rx="4" fill="#374151" />
        <rect x="22" y="35" width="16" height="4" rx="2" fill="#374151" opacity="0.3" />
      </g>

      <g transform="translate(85, 45)">
        <circle cx="30" cy="25" r="18" fill="#fbbf24" />
        <rect x="12" y="42" width="36" height="50" rx="8" fill="#00843d" />
        <rect x="8" y="55" width="12" height="30" rx="4" fill="#fbbf24" />
        <rect x="40" y="55" width="12" height="30" rx="4" fill="#fbbf24" />
        <rect x="18" y="88" width="10" height="28" rx="4" fill="#374151" />
        <rect x="32" y="88" width="10" height="28" rx="4" fill="#374151" />
        <rect x="20" y="48" width="20" height="16" rx="2" fill="white" opacity="0.9" />
      </g>

      <g transform="translate(130, 60)">
        <circle cx="25" cy="20" r="15" fill="#fde68a" />
        <rect x="10" y="34" width="30" height="42" rx="7" fill="#6366f1" />
        <rect x="6" y="45" width="10" height="25" rx="3" fill="#fde68a" />
        <rect x="34" y="45" width="10" height="25" rx="3" fill="#fde68a" />
        <rect x="14" y="72" width="8" height="22" rx="3" fill="#374151" />
        <rect x="26" y="72" width="8" height="22" rx="3" fill="#374151" />
      </g>

      <rect x="60" y="130" width="80" height="6" rx="3" fill="#c8102e" opacity="0.6" />
      <rect x="70" y="136" width="60" height="4" rx="2" fill="#00843d" opacity="0.6" />
    </svg>
  )
}
