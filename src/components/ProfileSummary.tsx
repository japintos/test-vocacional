import { motion } from 'framer-motion'
import { AlertTriangle, ShieldCheck } from 'lucide-react'
import { RIASEC_COLORS, RIASEC_LABELS, type RiasecCode, type TestResults } from '../types'

interface ProfileSummaryProps {
  results: TestResults
}

export function ProfileSummary({ results }: ProfileSummaryProps) {
  const { dominant, secondary, hollandCode, confidence, consistency, warnings } = results

  return (
    <div className="mb-8 grid gap-4 sm:grid-cols-2">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl border border-gray-100 bg-white p-6 shadow-lg"
      >
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-500">
          Tu código Holland
        </p>
        <div className="mb-3 flex items-baseline gap-3">
          <span className="text-4xl font-black tracking-tight text-misiones-red">
            {hollandCode}
          </span>
          <span className="text-lg font-bold text-gray-700">
            {RIASEC_LABELS[dominant]} – {RIASEC_LABELS[secondary]}
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          <ProfileBadge code={dominant} label="Dominante" />
          <ProfileBadge code={secondary} label="Secundario" />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-3xl border border-gray-100 bg-white p-6 shadow-lg"
      >
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-500">
          Confianza del resultado
        </p>
        <div className="mb-3 flex items-center gap-3">
          <ShieldCheck className="h-8 w-8 text-misiones-green" />
          <span className="text-4xl font-black text-gray-900">{confidence}%</span>
        </div>
        <p className="mb-3 text-sm text-gray-600">
          Consistencia interna: <strong>{consistency}%</strong>
        </p>
        <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
          <div
            className="h-full rounded-full bg-linear-to-r from-misiones-red to-misiones-green transition-all duration-700"
            style={{ width: `${confidence}%` }}
          />
        </div>
        <p className="mt-3 text-xs text-gray-500">
          Orientación vocacional, no diagnóstico definitivo. Consultá con un orientador del portal.
        </p>
      </motion.div>

      {warnings.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:col-span-2"
        >
          <div className="flex gap-3">
            <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600" />
            <div>
              <p className="mb-1 text-sm font-bold text-amber-800">Observaciones</p>
              <ul className="list-inside list-disc space-y-1 text-sm text-amber-700">
                {warnings.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}

function ProfileBadge({ code, label }: { code: RiasecCode; label: string }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold text-white"
      style={{ backgroundColor: RIASEC_COLORS[code] }}
    >
      {code} · {RIASEC_LABELS[code]}
      <span className="rounded bg-white/20 px-1.5 py-0.5 text-[10px]">{label}</span>
    </span>
  )
}
