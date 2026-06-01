import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'
import {
  RIASEC_CODES,
  RIASEC_COLORS,
  RIASEC_LABELS,
  type CategoryScores,
  type RiasecScores,
} from '../types'
import { SectionImage } from './SectionImage'

interface ResultsChartProps {
  riasec: RiasecScores
  categories: CategoryScores
}

export function ResultsChart({ riasec, categories }: ResultsChartProps) {
  const dimensionData = RIASEC_CODES.map((code) => ({
    subject: code,
    fullLabel: RIASEC_LABELS[code],
    code,
    value: riasec[code],
  }))

  const categoryData = [
    { name: 'Intereses', weight: '40%', value: categories.intereses, color: '#c8102e' },
    { name: 'Habilidades', weight: '35%', value: categories.habilidades, color: '#00843d' },
    { name: 'Valores', weight: '25%', value: categories.valores, color: '#7c3aed' },
  ]

  return (
    <div className="card-elevated overflow-hidden">
      <SectionImage
        imageKey="chart"
        variant="banner"
        className="rounded-none ring-0"
      />
      <div className="relative border-b border-line bg-linear-to-t from-white via-white/95 to-transparent px-6 py-5 sm:px-8">
        <p className="section-eyebrow mb-1">Análisis dimensional</p>
        <h3 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
          Perfil RIASEC
        </h3>
        <p className="mt-1 text-sm text-ink-muted">
          Modelo Holland · 6 dimensiones vocacionales
        </p>
      </div>

      <div className="grid gap-0 lg:grid-cols-2">
        <div className="border-b border-line p-4 sm:p-6 lg:border-b-0 lg:border-r">
          <div className="h-72 sm:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={dimensionData} cx="50%" cy="50%" outerRadius="72%">
                <PolarGrid stroke="#e3eae6" strokeDasharray="3 3" />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={{ fill: '#3d5248', fontSize: 13, fontWeight: 700 }}
                />
                <PolarRadiusAxis
                  angle={90}
                  domain={[0, 100]}
                  tick={{ fill: '#94a89e', fontSize: 9 }}
                  axisLine={false}
                  tickCount={5}
                />
                <Radar
                  name="Tu perfil"
                  dataKey="value"
                  stroke="#c8102e"
                  fill="url(#radarGradient)"
                  fillOpacity={1}
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: '#c8102e', strokeWidth: 0 }}
                />
                <defs>
                  <linearGradient id="radarGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#c8102e" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#00843d" stopOpacity={0.08} />
                  </linearGradient>
                </defs>
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #e3eae6',
                    boxShadow: '0 8px 24px rgb(12 26 20 / 0.08)',
                    fontFamily: 'Plus Jakarta Sans, Inter, sans-serif',
                    fontSize: '13px',
                  }}
                  formatter={(value, _name, props) => {
                    const payload = props.payload as { code: string; fullLabel: string }
                    return [`${value}%`, `${payload.code} · ${payload.fullLabel}`]
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="flex flex-col justify-center gap-6 p-6 sm:p-8">
          <div>
            <p className="section-eyebrow mb-4">Por categoría evaluada</p>
            <div className="space-y-4">
              {categoryData.map((item) => (
                <div key={item.name}>
                  <div className="mb-2 flex items-baseline justify-between">
                    <span className="text-sm font-semibold text-ink-secondary">
                      {item.name}
                      <span className="ml-1.5 text-xs font-medium text-ink-faint">
                        {item.weight}
                      </span>
                    </span>
                    <span className="font-display text-sm font-extrabold" style={{ color: item.color }}>
                      {item.value}%
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-line">
                    <div
                      className="h-full rounded-full transition-all duration-700 ease-out"
                      style={{ width: `${item.value}%`, backgroundColor: item.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 rounded-xl bg-surface-muted p-3 ring-1 ring-line sm:grid-cols-6">
            {RIASEC_CODES.map((code) => (
              <div
                key={code}
                className="rounded-lg bg-white px-1 py-2.5 text-center ring-1 ring-line/60"
              >
                <p
                  className="font-display text-lg font-extrabold leading-none sm:text-xl"
                  style={{ color: RIASEC_COLORS[code] }}
                >
                  {riasec[code]}
                </p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-wide text-ink-faint">
                  {code}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
