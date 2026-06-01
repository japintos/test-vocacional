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

interface ResultsChartProps {
  riasec: RiasecScores
  categories: CategoryScores
}

export function ResultsChart({ riasec, categories }: ResultsChartProps) {
  const dimensionData = RIASEC_CODES.map((code) => ({
    subject: RIASEC_LABELS[code],
    code,
    value: riasec[code],
    fullMark: 100,
  }))

  const categoryData = [
    { name: 'Intereses (40%)', value: categories.intereses },
    { name: 'Habilidades (35%)', value: categories.habilidades },
    { name: 'Valores (25%)', value: categories.valores },
  ]

  return (
    <div className="w-full rounded-3xl border border-gray-100 bg-white p-6 shadow-xl shadow-gray-200/60">
      <h3 className="mb-1 text-xl font-bold text-gray-900">Perfil RIASEC</h3>
      <p className="mb-6 text-sm text-gray-500">
        Modelo Holland de 6 dimensiones vocacionales con pesos por categoría
      </p>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="h-80 sm:h-96">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={dimensionData} cx="50%" cy="50%" outerRadius="70%">
              <PolarGrid stroke="#e5e7eb" />
              <PolarAngleAxis
                dataKey="subject"
                tick={{ fill: '#374151', fontSize: 11, fontWeight: 600 }}
              />
              <PolarRadiusAxis
                angle={90}
                domain={[0, 100]}
                tick={{ fill: '#9ca3af', fontSize: 9 }}
                axisLine={false}
              />
              <Radar
                name="Tu perfil"
                dataKey="value"
                stroke="#c8102e"
                fill="#c8102e"
                fillOpacity={0.2}
                strokeWidth={2}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: '12px',
                  border: '1px solid #e5e7eb',
                  fontSize: '14px',
                }}
                formatter={(value, _name, props) => {
                  const code = (props.payload as { code: string }).code
                  return [`${value}%`, `${code} · ${RIASEC_LABELS[code as keyof typeof RIASEC_LABELS]}`]
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-col justify-center gap-5">
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Por categoría evaluada
          </p>
          {categoryData.map((item) => (
            <div key={item.name}>
              <div className="mb-1.5 flex justify-between text-sm font-medium">
                <span className="text-gray-700">{item.name}</span>
                <span className="text-misiones-green">{item.value}%</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full rounded-full bg-linear-to-r from-misiones-red to-misiones-green transition-all duration-700"
                  style={{ width: `${item.value}%` }}
                />
              </div>
            </div>
          ))}

          <div className="mt-2 grid grid-cols-3 gap-2 rounded-2xl bg-misiones-cream p-4 sm:grid-cols-6">
            {RIASEC_CODES.map((code) => (
              <div key={code} className="text-center">
                <p
                  className="text-xl font-extrabold sm:text-2xl"
                  style={{ color: RIASEC_COLORS[code] }}
                >
                  {riasec[code]}%
                </p>
                <p className="text-[10px] font-bold text-gray-500 sm:text-xs">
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
