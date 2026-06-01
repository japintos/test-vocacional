import { RotateCcw } from 'lucide-react'
import type { Screen } from '../types'

interface AppHeaderProps {
  screen: Screen
  onReset: () => void
}

export function AppHeader({ screen, onReset }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-line/80 bg-white/75 backdrop-blur-xl backdrop-saturate-150">
      <div className="institutional-stripe" />
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-8">
        <div className="flex items-center gap-3.5">
          <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl shadow-sm">
            <div className="absolute inset-0 bg-linear-to-br from-misiones-red via-white to-misiones-green" />
            <span className="relative font-display text-sm font-extrabold text-ink">M</span>
          </div>
          <div className="leading-tight">
            <p className="font-display text-[10px] font-bold uppercase tracking-[0.14em] text-misiones-green">
              Portal Académico
            </p>
            <p className="font-display text-sm font-bold tracking-tight text-ink">
              Test Vocacional RIASEC
            </p>
          </div>
        </div>

        {screen !== 'intro' && (
          <button
            onClick={onReset}
            className="btn btn-ghost !min-h-10 !px-3.5 !py-2 !text-sm !font-semibold"
            aria-label="Reiniciar test"
          >
            <RotateCcw className="h-4 w-4" />
            <span className="hidden sm:inline">Reiniciar</span>
          </button>
        )}
      </div>
    </header>
  )
}
