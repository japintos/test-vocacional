import { careers } from '../data/careers'
import { likertQuestions, questionMap } from '../data/questions'
import {
  CATEGORY_WEIGHTS,
  RIASEC_CODES,
  type CategoryScores,
  type Question,
  type RiasecCode,
  type RiasecScores,
  type TestResults,
} from '../types'

const EMPTY_RIASEC = (): RiasecScores => ({ R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 })

function normalizeLikert(value: number, reverse?: boolean): number {
  const score = reverse ? 6 - value : value
  return (score - 1) / 4
}

function addToRiasec(
  target: RiasecScores,
  code: RiasecCode,
  value: number,
  weight: number,
): void {
  target[code] += value * weight
}

export function calculateResults(
  answers: Record<number, number | string>,
): TestResults {
  const rawRiasec = EMPTY_RIASEC()
  const categoryTotals: CategoryScores = { intereses: 0, habilidades: 0, valores: 0 }
  const categoryCounts: CategoryScores = { intereses: 0, habilidades: 0, valores: 0 }
  const likertValues: number[] = []

  for (const question of likertQuestions) {
    const answer = answers[question.id]
    if (typeof answer !== 'number') continue

    const normalized = normalizeLikert(answer, question.reverse)
    const categoryWeight = CATEGORY_WEIGHTS[question.category]

    addToRiasec(rawRiasec, question.riasec, normalized, categoryWeight)
    categoryTotals[question.category] += answer
    categoryCounts[question.category] += 1
    likertValues.push(answer)
  }

  for (const [idStr, answer] of Object.entries(answers)) {
    const id = Number(idStr)
    const question = questionMap.get(id)
    if (!question || question.type !== 'situational' || typeof answer !== 'string') continue

    const option = question.options.find((o) => o.id === answer)
    if (!option) continue

    const boost = 0.85
    for (const code of RIASEC_CODES) {
      const weight = option.weights[code]
      if (weight) addToRiasec(rawRiasec, code, weight * boost, 0.35)
    }
  }

  const riasec = normalizeRiasecProfile(rawRiasec)
  const categories = computeCategoryScores(categoryTotals, categoryCounts)
  const { dominant, secondary, hollandCode } = getHollandProfile(riasec)
  const consistency = computeConsistency(answers, likertValues)
  const confidence = Math.round(consistency * 0.85 + computeSpreadScore(likertValues) * 0.15)
  const warnings = buildWarnings(answers, likertValues, consistency)
  const careerMatches = computeCareerMatches(riasec, confidence)

  return {
    riasec,
    categories,
    dominant,
    secondary,
    hollandCode,
    consistency,
    confidence,
    warnings,
    careerMatches,
  }
}

function normalizeRiasecProfile(raw: RiasecScores): RiasecScores {
  const max = Math.max(...RIASEC_CODES.map((c) => raw[c]), 0.001)
  const result = EMPTY_RIASEC()
  for (const code of RIASEC_CODES) {
    result[code] = Math.round((raw[code] / max) * 100)
  }
  return result
}

function computeCategoryScores(
  totals: CategoryScores,
  counts: CategoryScores,
): CategoryScores {
  const max = 5
  return {
    intereses: counts.intereses
      ? Math.round((totals.intereses / (counts.intereses * max)) * 100)
      : 0,
    habilidades: counts.habilidades
      ? Math.round((totals.habilidades / (counts.habilidades * max)) * 100)
      : 0,
    valores: counts.valores
      ? Math.round((totals.valores / (counts.valores * max)) * 100)
      : 0,
  }
}

function getHollandProfile(riasec: RiasecScores): {
  dominant: RiasecCode
  secondary: RiasecCode
  hollandCode: string
} {
  const sorted = [...RIASEC_CODES].sort((a, b) => riasec[b] - riasec[a])
  return {
    dominant: sorted[0],
    secondary: sorted[1],
    hollandCode: `${sorted[0]}${sorted[1]}`,
  }
}

function computeConsistency(
  answers: Record<number, number | string>,
  likertValues: number[],
): number {
  let pairScore = 100
  let pairCount = 0
  const checked = new Set<number>()

  for (const question of likertQuestions) {
    if (!question.consistencyPairId || checked.has(question.id)) continue

    const pair = likertQuestions.find((q) => q.id === question.consistencyPairId)
    if (!pair) continue

    const a1 = answers[question.id]
    const a2 = answers[pair.id]
    if (typeof a1 !== 'number' || typeof a2 !== 'number') continue

    const n1 = normalizeLikert(a1, question.reverse)
    const n2 = normalizeLikert(a2, pair.reverse)
    const diff = Math.abs(n1 - n2)
    pairScore += (1 - diff) * 100
    pairCount += 1
    checked.add(question.id)
    checked.add(pair.id)
  }

  const pairConsistency = pairCount ? pairScore / (pairCount + 1) : 100
  const uniformPenalty = isUniformResponding(likertValues) ? 25 : 0

  return Math.max(0, Math.min(100, Math.round(pairConsistency - uniformPenalty)))
}

function isUniformResponding(values: number[]): boolean {
  if (values.length < 5) return false
  const unique = new Set(values)
  return unique.size <= 1
}

function computeSpreadScore(values: number[]): number {
  if (values.length === 0) return 50
  const mean = values.reduce((a, b) => a + b, 0) / values.length
  const variance =
    values.reduce((sum, v) => sum + (v - mean) ** 2, 0) / values.length
  const stdDev = Math.sqrt(variance)
  return Math.min(100, Math.round(stdDev * 40))
}

function buildWarnings(
  answers: Record<number, number | string>,
  likertValues: number[],
  consistency: number,
): string[] {
  const warnings: string[] = []

  if (isUniformResponding(likertValues)) {
    warnings.push(
      'Respondiste igual en casi todas las preguntas. Intentá reflexionar cada ítem por separado para resultados más precisos.',
    )
  }

  if (consistency < 60) {
    warnings.push(
      'Detectamos respuestas inconsistentes en algunos pares de preguntas. Considerá repetir el test con más atención.',
    )
  }

  const allHigh = likertValues.length > 0 && likertValues.every((v) => v >= 4)
  if (allHigh) {
    warnings.push(
      'Todas tus respuestas fueron muy altas. Esto puede inflar el resultado; respondé con honestidad sobre tus preferencias reales.',
    )
  }

  const answeredCount = Object.keys(answers).length
  if (answeredCount < likertQuestions.length + 3) {
    warnings.push('No completaste todas las preguntas del test.')
  }

  return warnings
}

function cosineSimilarity(a: RiasecScores, b: RiasecScores): number {
  let dot = 0
  let magA = 0
  let magB = 0
  for (const code of RIASEC_CODES) {
    dot += a[code] * b[code]
    magA += a[code] ** 2
    magB += b[code] ** 2
  }
  if (magA === 0 || magB === 0) return 0
  return dot / (Math.sqrt(magA) * Math.sqrt(magB))
}

function computeCareerMatches(riasec: RiasecScores, confidence: number) {
  const margin = Math.round((100 - confidence) * 0.12)

  return careers
    .map((career) => {
      const profilePercent = EMPTY_RIASEC()
      const maxProfile = Math.max(...RIASEC_CODES.map((c) => career.profile[c]))
      for (const code of RIASEC_CODES) {
        profilePercent[code] = Math.round((career.profile[code] / maxProfile) * 100)
      }

      const similarity = cosineSimilarity(riasec, profilePercent)
      const match = Math.round(similarity * 100)

      return {
        career,
        match,
        matchMin: Math.max(0, match - margin),
        matchMax: Math.min(100, match + margin),
      }
    })
    .sort((a, b) => b.match - a.match)
}

export function shuffleArray<T>(array: T[]): T[] {
  const result = [...array]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

export function buildQuestionOrder(): number[] {
  const likertIds = likertQuestions.map((q) => q.id)
  const shuffled = shuffleArray(likertIds)
  const situationalIds = [101, 102, 103]

  const order = [...shuffled]
  order.splice(12, 0, situationalIds[0])
  order.splice(25, 0, situationalIds[1])
  order.push(situationalIds[2])

  return order
}

export function getOrderedQuestions(order: number[]): Question[] {
  return order.map((id) => questionMap.get(id)!).filter(Boolean)
}
