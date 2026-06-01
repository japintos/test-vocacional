import { motion } from 'framer-motion'
import { AlertTriangle, ShieldCheck, Sparkles } from 'lucide-react'
import { riasecToImageKey } from '../data/images'
import { RIASEC_COLORS, RIASEC_LABELS, type RiasecCode, type TestResults } from '../types'
import { SectionImage } from './SectionImage'

interface ProfileSummaryProps {
  results: TestResults
}

export function ProfileSummary({ results }: ProfileSummaryProps) {
  const { dominant, secondary, hollandCode, confidence, consistency, warnings, riasec } =
    results

  return (
    <div className="mb-10 grid gap-4 lg:grid-cols-12">
      {/* Holland code — hero card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-elevated relative overflow-hidden lg:col-span-7"
      >
        <SectionImage
          imageKey={riasecToImageKey(dominant)}
          variant="compact"
          className="rounded-none rounded-t-[1.65rem] ring-0 opacity-90"
        />

        <div className="relative p-6 sm:p-8">
          <span className="badge badge-red mb-4">
            <Sparkles className="h-3 w-3" />
            Código Holland
          </span>

          <div className="mb-5 flex flex-wrap items-end gap-x-4 gap-y-2">
            <span className="font-display text-6xl font-extrabold leading-none tracking-tighter text-misiones-red sm:text-7xl">
              {hollandCode}
            </span>
            <div className="pb-1">
              <p className="font-display text-lg font-bold text-ink sm:text-xl">
                {RIASEC_LABELS[dominant]}
              </p>
              <p className="text-sm font-medium text-ink-muted">
                con perfil {RIASEC_LABELS[secondary].toLowerCase()}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <ProfileBadge code={dominant} label="Dominante" score={riasec[dominant]} />
            <ProfileBadge code={secondary} label="Secundario" score={riasec[secondary]} />
          </div>
        </div>
      </motion.div>

      {/* Confidence card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08 }}
        className="card p-6 lg:col-span-5"
      >
        <p className="section-eyebrow mb-3">Confianza del resultado</p>

        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-misiones-green-soft">
            <ShieldCheck className="h-5 w-5 text-misiones-green" />
          </div>
          <div>
            <p className="font-display text-4xl font-extrabold tracking-tight text-ink">
              {confidence}
              <span className="text-xl text-ink-faint">%</span>
            </p>
            <p className="text-xs font-medium text-ink-muted">
              Consistencia interna: {consistency}%
            </p>
          </div>
        </div>

        <div className="mb-4 h-2 overflow-hidden rounded-full bg-line">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${confidence}%` }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="h-full rounded-full bg-linear-to-r from-misiones-red to-misiones-green"
          />
        </div>

        <p className="text-xs leading-relaxed text-ink-faint">
          Orientación vocacional basada en autoevaluación. Consultá con un orientador del portal
          para validar tu decisión.
        </p>
      </motion.div>

      {warnings.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16 }}
          className="rounded-2xl border border-amber-200/80 bg-linear-to-r from-amber-50 to-orange-50/50 p-5 lg:col-span-12"
        >
          <div className="flex gap-3.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-100">
              <AlertTriangle className="h-4 w-4 text-amber-700" />
            </div>
            <div>
              <p className="font-display mb-1.5 text-sm font-bold text-amber-900">
                Observaciones sobre tus respuestas
              </p>
              <ul className="space-y-1.5">
                {warnings.map((w) => (
                  <li key={w} className="flex gap-2 text-sm leading-relaxed text-amber-800">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber-500" />
                    {w}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}

function ProfileBadge({
  code,
  label,
  score,
}: {
  code: RiasecCode
  label: string
  score: number
}) {
  return (
    <span
      className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold text-white shadow-sm"
      style={{ backgroundColor: RIASEC_COLORS[code] }}
    >
      <span className="font-display text-sm">{code}</span>
      <span className="opacity-90">{RIASEC_LABELS[code]}</span>
      <span className="rounded-md bg-white/20 px-1.5 py-0.5 text-[10px]">{score}%</span>
      <span className="rounded-md bg-black/15 px-1.5 py-0.5 text-[10px] font-semibold">
        {label}
      </span>
    </span>
  )
}
