import type { QuestionCategory, RiasecCode } from '../types'

export type SectionImageKey =
  | 'intro'
  | 'results'
  | 'escenario'
  | 'chart'
  | 'analysis'
  | 'intereses'
  | 'habilidades'
  | 'valores'

type ImageLoader = () => Promise<{ default: string }>

export const imageLoaders: Record<SectionImageKey, ImageLoader> = {
  intro: () => import('../assets/images/hero-intro.webp'),
  results: () => import('../assets/images/results-header.webp'),
  escenario: () => import('../assets/images/category-escenario.webp'),
  chart: () => import('../assets/images/chart-riasec.webp'),
  analysis: () => import('../assets/images/profile-analysis.webp'),
  intereses: () => import('../assets/images/category-intereses.webp'),
  habilidades: () => import('../assets/images/category-habilidades.webp'),
  valores: () => import('../assets/images/category-valores.webp'),
}

export const imageAlt: Record<SectionImageKey, string> = {
  intro: 'Estudiantes explorando su vocación en el portal académico de Misiones',
  results: 'Estudiante celebrando sus resultados de orientación vocacional',
  escenario: 'Ilustración de decisión entre distintos caminos vocacionales',
  chart: 'Visualización del perfil RIASEC en seis dimensiones vocacionales',
  analysis: 'Orientador ayudando a interpretar el perfil vocacional del estudiante',
  intereses: 'Ilustración sobre exploración de intereses vocacionales',
  habilidades: 'Ilustración sobre habilidades y competencias del estudiante',
  valores: 'Ilustración sobre valores personales en la elección de carrera',
}

export function categoryToImageKey(category: QuestionCategory): SectionImageKey {
  return category
}

/** Imagen decorativa según dimensión RIASEC dominante */
export function riasecToImageKey(code: RiasecCode): SectionImageKey {
  const map: Record<RiasecCode, SectionImageKey> = {
    R: 'habilidades',
    I: 'intereses',
    A: 'valores',
    S: 'intereses',
    E: 'habilidades',
    C: 'valores',
  }
  return map[code]
}

export function preloadImage(key: SectionImageKey): void {
  void imageLoaders[key]()
}

/** Precarga imágenes del test al iniciar (en segundo plano) */
export function preloadTestImages(): void {
  const keys: SectionImageKey[] = [
    'intereses',
    'habilidades',
    'valores',
    'escenario',
  ]
  keys.forEach(preloadImage)
}
