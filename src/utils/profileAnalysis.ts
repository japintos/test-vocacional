import {
  RIASEC_LABELS,
  type RiasecCode,
  type TestResults,
} from '../types'

const RIASEC_DESCRIPTIONS: Record<RiasecCode, string> = {
  R: 'preferís actividades concretas, trabajo manual o técnico, y resolver problemas de forma práctica.',
  I: 'te atraen el análisis, la investigación y el pensamiento crítico orientado a comprender cómo funcionan las cosas.',
  A: 'valorás la creatividad, la expresión personal y los entornos con libertad para innovar.',
  S: 'destacás en la interacción con otras personas, el apoyo y la colaboración en equipo.',
  E: 'te motivan liderar, persuadir, emprender proyectos y tomar decisiones con impacto.',
  C: 'te sentís cómodo/a con la organización, los datos, los procedimientos y el trabajo estructurado.',
}

export interface ProfileAnalysis {
  headline: string
  summary: string
  dominantInsight: string
  secondaryInsight: string
  careerInsight: string
  confidenceNote: string
}

export function buildProfileAnalysis(results: TestResults): ProfileAnalysis {
  const { dominant, secondary, hollandCode, confidence, consistency, careerMatches } = results
  const topMatch = careerMatches[0]

  const dominantLabel = RIASEC_LABELS[dominant]
  const secondaryLabel = RIASEC_LABELS[secondary]

  const headline = `Perfil ${hollandCode}: ${dominantLabel} con influencia ${secondaryLabel.toLowerCase()}`

  const summary =
    `Tu código Holland ${hollandCode} combina una orientación ${dominantLabel.toLowerCase()} ` +
    `con rasgos ${secondaryLabel.toLowerCase()}s. Esto sugiere un perfil vocacional donde ` +
    `${RIASEC_DESCRIPTIONS[dominant].replace(/\.$/, '')}, complementado por una tendencia a ` +
    `${RIASEC_DESCRIPTIONS[secondary].replace(/\.$/, '')}.`

  const dominantInsight =
    `Dimensión dominante (${dominant} · ${dominantLabel}): con un ${results.riasec[dominant]}% de afinidad, ` +
    `esta es la dimensión que más define tu orientación actual según tus respuestas.`

  const secondaryInsight =
    `Dimensión secundaria (${secondary} · ${secondaryLabel}): con un ${results.riasec[secondary]}%, ` +
    `aporta matices importantes a tu perfil y puede orientarte hacia carreras híbridas.`

  const careerInsight = topMatch
    ? `La carrera con mayor compatibilidad es ${topMatch.career.name} (${topMatch.match}%, rango ${topMatch.matchMin}–${topMatch.matchMax}%), ` +
      `del área de ${topMatch.career.field.toLowerCase()}. ${topMatch.career.description}`
    : 'Completá el test para obtener recomendaciones de carrera personalizadas.'

  let confidenceNote: string
  if (confidence >= 75) {
    confidenceNote =
      `Confianza del ${confidence}% (consistencia ${consistency}%): tus respuestas muestran un patrón claro y coherente. ` +
      'Este resultado es una base sólida para explorar opciones académicas.'
  } else if (confidence >= 55) {
    confidenceNote =
      `Confianza del ${confidence}% (consistencia ${consistency}%): el perfil es interpretable, aunque conviene revisar ` +
      'las observaciones señaladas y contrastar con un orientador vocacional.'
  } else {
    confidenceNote =
      `Confianza del ${confidence}% (consistencia ${consistency}%): hay variabilidad en tus respuestas. ` +
      'Te recomendamos repetir el test con más calma o consultar con un orientador del portal.'
  }

  return {
    headline,
    summary,
    dominantInsight,
    secondaryInsight,
    careerInsight,
    confidenceNote,
  }
}
