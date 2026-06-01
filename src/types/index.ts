export type QuestionCategory = 'intereses' | 'habilidades' | 'valores'

export type QuestionType = 'likert' | 'situational'

export type Screen = 'intro' | 'test' | 'results'

export type RiasecCode = 'R' | 'I' | 'A' | 'S' | 'E' | 'C'

export interface RiasecScores {
  R: number
  I: number
  A: number
  S: number
  E: number
  C: number
}

export interface LikertQuestion {
  id: number
  type: 'likert'
  text: string
  category: QuestionCategory
  riasec: RiasecCode
  icon: string
  reverse?: boolean
  consistencyPairId?: number
}

export interface SituationalOption {
  id: string
  text: string
  weights: Partial<RiasecScores>
}

export interface SituationalQuestion {
  id: number
  type: 'situational'
  text: string
  icon: string
  options: SituationalOption[]
}

export type Question = LikertQuestion | SituationalQuestion

export interface Career {
  id: string
  name: string
  description: string
  profile: RiasecScores
  icon: string
  color: string
  field: string
}

export interface CategoryScores {
  intereses: number
  habilidades: number
  valores: number
}

export interface CareerMatch {
  career: Career
  match: number
  matchMin: number
  matchMax: number
}

export interface TestResults {
  riasec: RiasecScores
  categories: CategoryScores
  dominant: RiasecCode
  secondary: RiasecCode
  hollandCode: string
  consistency: number
  confidence: number
  warnings: string[]
  careerMatches: CareerMatch[]
}

export const LIKERT_LABELS = [
  'Nada',
  'Poco',
  'Algo',
  'Bastante',
  'Mucho',
] as const

export const CATEGORY_LABELS: Record<QuestionCategory, string> = {
  intereses: 'Intereses',
  habilidades: 'Habilidades',
  valores: 'Valores',
}

export const RIASEC_LABELS: Record<RiasecCode, string> = {
  R: 'Realista',
  I: 'Investigador',
  A: 'Artístico',
  S: 'Social',
  E: 'Emprendedor',
  C: 'Convencional',
}

export const RIASEC_COLORS: Record<RiasecCode, string> = {
  R: '#b45309',
  I: '#c8102e',
  A: '#7c3aed',
  S: '#00843d',
  E: '#d97706',
  C: '#0369a1',
}

export const CATEGORY_WEIGHTS: Record<QuestionCategory, number> = {
  intereses: 0.4,
  habilidades: 0.35,
  valores: 0.25,
}

export const RIASEC_CODES: RiasecCode[] = ['R', 'I', 'A', 'S', 'E', 'C']
