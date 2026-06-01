import { jsPDF } from 'jspdf'
import {
  RIASEC_CODES,
  RIASEC_COLORS,
  RIASEC_LABELS,
  type TestResults,
} from '../types'
import { buildProfileAnalysis } from './profileAnalysis'

const BRAND = {
  red: [200, 16, 46] as [number, number, number],
  green: [0, 132, 61] as [number, number, number],
  ink: [12, 26, 20] as [number, number, number],
  inkMuted: [107, 127, 116] as [number, number, number],
  inkFaint: [148, 168, 158] as [number, number, number],
  line: [227, 234, 230] as [number, number, number],
  cream: [247, 250, 248] as [number, number, number],
  white: [255, 255, 255] as [number, number, number],
}

const PAGE = { w: 210, h: 297, margin: 18, contentW: 174 }

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

function drawStripe(doc: jsPDF, y: number) {
  const third = PAGE.w / 3
  doc.setFillColor(...BRAND.red)
  doc.rect(0, y, third, 2.5, 'F')
  doc.setFillColor(...BRAND.white)
  doc.rect(third, y, third, 2.5, 'F')
  doc.setFillColor(...BRAND.green)
  doc.rect(third * 2, y, third, 2.5, 'F')
}

function drawHeader(doc: jsPDF) {
  drawStripe(doc, 0)

  doc.setFillColor(...BRAND.cream)
  doc.rect(0, 2.5, PAGE.w, 22, 'F')

  doc.setFillColor(...BRAND.red)
  doc.roundedRect(PAGE.margin, 6, 10, 10, 2, 2, 'F')
  doc.setFillColor(...BRAND.green)
  doc.triangle(PAGE.margin + 10, 6, PAGE.margin + 10, 16, PAGE.margin + 5, 11, 'F')

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(7)
  doc.setTextColor(...BRAND.green)
  doc.text('PORTAL ACADÉMICO', PAGE.margin + 14, 9)

  doc.setFontSize(11)
  doc.setTextColor(...BRAND.ink)
  doc.text('Test Vocacional RIASEC', PAGE.margin + 14, 14.5)

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8)
  doc.setTextColor(...BRAND.inkFaint)
  doc.text('Modelo Holland · Misiones', PAGE.w - PAGE.margin, 12, { align: 'right' })
}

function drawFooter(doc: jsPDF, pageNum: number, totalPages: number) {
  const y = PAGE.h - 12
  drawStripe(doc, y - 4)

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(7)
  doc.setTextColor(...BRAND.inkMuted)
  doc.text('Portal Académico de Misiones · Test Vocacional RIASEC', PAGE.margin, y)
  doc.text(
    'Desarrollado por Pintos Julio y Burgos Agustín · www.webxpert.com.ar',
    PAGE.margin,
    y + 4,
  )
  doc.text(`Pág. ${pageNum}/${totalPages}`, PAGE.w - PAGE.margin, y, { align: 'right' })
}

function wrapText(doc: jsPDF, text: string, x: number, y: number, maxW: number, lineH: number) {
  const lines = doc.splitTextToSize(text, maxW)
  doc.text(lines, x, y)
  return y + lines.length * lineH
}

function ensureSpace(doc: jsPDF, y: number, needed: number, pageTracker: { page: number }) {
  if (y + needed > PAGE.h - 22) {
    doc.addPage()
    drawHeader(doc)
    pageTracker.page += 1
    return 28
  }
  return y
}

function drawSectionTitle(doc: jsPDF, title: string, y: number) {
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(7)
  doc.setTextColor(...BRAND.inkMuted)
  doc.text(title.toUpperCase(), PAGE.margin, y)
  return y + 5
}

function drawHollandBlock(doc: jsPDF, results: TestResults, y: number) {
  doc.setFillColor(...BRAND.white)
  doc.setDrawColor(...BRAND.line)
  doc.roundedRect(PAGE.margin, y, PAGE.contentW, 38, 3, 3, 'FD')

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(7)
  doc.setTextColor(...BRAND.red)
  doc.text('CÓDIGO HOLLAND', PAGE.margin + 6, y + 8)

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(32)
  doc.setTextColor(...BRAND.red)
  doc.text(results.hollandCode, PAGE.margin + 6, y + 24)

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(12)
  doc.setTextColor(...BRAND.ink)
  doc.text(RIASEC_LABELS[results.dominant], PAGE.margin + 38, y + 18)

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9)
  doc.setTextColor(...BRAND.inkMuted)
  doc.text(
    `con perfil ${RIASEC_LABELS[results.secondary].toLowerCase()}`,
    PAGE.margin + 38,
    y + 24,
  )

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(22)
  doc.setTextColor(...BRAND.ink)
  doc.text(`${results.confidence}%`, PAGE.w - PAGE.margin - 6, y + 18, { align: 'right' })

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8)
  doc.setTextColor(...BRAND.inkMuted)
  doc.text('Confianza', PAGE.w - PAGE.margin - 6, y + 24, { align: 'right' })
  doc.text(`Consistencia: ${results.consistency}%`, PAGE.w - PAGE.margin - 6, y + 30, {
    align: 'right',
  })

  return y + 44
}

function drawRiasecBars(doc: jsPDF, results: TestResults, y: number) {
  y = drawSectionTitle(doc, 'Perfil RIASEC', y)

  doc.setFillColor(...BRAND.white)
  doc.setDrawColor(...BRAND.line)
  doc.roundedRect(PAGE.margin, y, PAGE.contentW, 52, 3, 3, 'FD')

  let barY = y + 8
  for (const code of RIASEC_CODES) {
    const score = results.riasec[code]
    const color = hexToRgb(RIASEC_COLORS[code])
    const barW = (PAGE.contentW - 24) * (score / 100)

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(8)
    doc.setTextColor(...color)
    doc.text(code, PAGE.margin + 6, barY + 3)

    doc.setFont('helvetica', 'normal')
    doc.setTextColor(...BRAND.inkMuted)
    doc.text(RIASEC_LABELS[code], PAGE.margin + 14, barY + 3)

    doc.setFillColor(...BRAND.line)
    doc.roundedRect(PAGE.margin + 50, barY - 2, PAGE.contentW - 74, 4, 2, 2, 'F')

    doc.setFillColor(...color)
    doc.roundedRect(PAGE.margin + 50, barY - 2, Math.max(barW, 1), 4, 2, 2, 'F')

    doc.setFont('helvetica', 'bold')
    doc.setTextColor(...BRAND.ink)
    doc.text(`${score}%`, PAGE.w - PAGE.margin - 6, barY + 3, { align: 'right' })

    barY += 7.5
  }

  return y + 58
}

function drawCategories(doc: jsPDF, results: TestResults, y: number) {
  y = drawSectionTitle(doc, 'Por categoría evaluada', y)

  const items = [
    { name: 'Intereses', weight: '40%', value: results.categories.intereses, color: BRAND.red },
    {
      name: 'Habilidades',
      weight: '35%',
      value: results.categories.habilidades,
      color: BRAND.green,
    },
    {
      name: 'Valores',
      weight: '25%',
      value: results.categories.valores,
      color: [124, 58, 237] as [number, number, number],
    },
  ]

  doc.setFillColor(...BRAND.white)
  doc.setDrawColor(...BRAND.line)
  doc.roundedRect(PAGE.margin, y, PAGE.contentW, 30, 3, 3, 'FD')

  let itemY = y + 8
  for (const item of items) {
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(9)
    doc.setTextColor(...BRAND.ink)
    doc.text(`${item.name} (${item.weight})`, PAGE.margin + 6, itemY)

    doc.setFont('helvetica', 'bold')
    doc.setTextColor(...item.color)
    doc.text(`${item.value}%`, PAGE.w - PAGE.margin - 6, itemY, { align: 'right' })

    doc.setFillColor(...BRAND.line)
    doc.roundedRect(PAGE.margin + 6, itemY + 2, PAGE.contentW - 12, 3, 1.5, 1.5, 'F')

    doc.setFillColor(...item.color)
    doc.roundedRect(
      PAGE.margin + 6,
      itemY + 2,
      Math.max((PAGE.contentW - 12) * (item.value / 100), 1),
      3,
      1.5,
      1.5,
      'F',
    )

    itemY += 9
  }

  return y + 36
}

function drawAnalysis(doc: jsPDF, results: TestResults, y: number, pageTracker: { page: number }) {
  y = ensureSpace(doc, y, 60, pageTracker)
  y = drawSectionTitle(doc, 'Análisis de tu perfil', y)

  const analysis = buildProfileAnalysis(results)
  const paragraphs = [
    analysis.summary,
    analysis.dominantInsight,
    analysis.secondaryInsight,
    analysis.careerInsight,
    analysis.confidenceNote,
  ]

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(10)
  doc.setTextColor(...BRAND.ink)
  y = wrapText(doc, analysis.headline, PAGE.margin, y, PAGE.contentW, 4.5) + 4

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9)
  doc.setTextColor(...BRAND.inkMuted)

  for (const paragraph of paragraphs) {
    y = ensureSpace(doc, y, 20, pageTracker)
    y = wrapText(doc, paragraph, PAGE.margin, y, PAGE.contentW, 4.2) + 3
  }

  if (results.warnings.length > 0) {
    y = ensureSpace(doc, y, 20, pageTracker)
    doc.setFillColor(255, 251, 235)
    doc.setDrawColor(251, 191, 36)
    const warnH = 10 + results.warnings.length * 5
    doc.roundedRect(PAGE.margin, y, PAGE.contentW, warnH, 3, 3, 'FD')

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(8)
    doc.setTextColor(146, 64, 14)
    doc.text('Observaciones', PAGE.margin + 6, y + 6)

    doc.setFont('helvetica', 'normal')
    doc.setFontSize(8)
    let warnY = y + 11
    for (const warning of results.warnings) {
      warnY = wrapText(doc, `• ${warning}`, PAGE.margin + 6, warnY, PAGE.contentW - 12, 4) + 1
    }
    y += warnH + 4
  }

  return y + 2
}

function drawCareers(doc: jsPDF, results: TestResults, y: number, pageTracker: { page: number }) {
  y = ensureSpace(doc, y, 40, pageTracker)
  y = drawSectionTitle(doc, 'Top 5 carreras recomendadas', y)

  const topMatches = results.careerMatches.slice(0, 5)

  for (const [index, match] of topMatches.entries()) {
    const isTop = index === 0
    const cardH = isTop ? 36 : 28
    y = ensureSpace(doc, y, cardH + 4, pageTracker)

    const color = hexToRgb(match.career.color)

    doc.setFillColor(...BRAND.white)
    doc.setDrawColor(...(isTop ? BRAND.green : BRAND.line))
    doc.roundedRect(PAGE.margin, y, PAGE.contentW, cardH, 3, 3, 'FD')

    if (isTop) {
      doc.setFillColor(...BRAND.red)
      doc.rect(PAGE.margin, y, PAGE.contentW / 3, 1.2, 'F')
      doc.setFillColor(...BRAND.green)
      doc.rect(PAGE.margin + PAGE.contentW / 3, y, PAGE.contentW / 3, 1.2, 'F')
      doc.setFillColor(...BRAND.red)
      doc.rect(PAGE.margin + (PAGE.contentW / 3) * 2, y, PAGE.contentW / 3, 1.2, 'F')
    }

    doc.setFillColor(...(isTop ? BRAND.green : BRAND.inkMuted))
    doc.roundedRect(PAGE.margin + 6, y + (isTop ? 6 : 5), 7, 7, 1.5, 1.5, 'F')
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(9)
    doc.setTextColor(...BRAND.white)
    doc.text(String(index + 1), PAGE.margin + 9.5, y + (isTop ? 11 : 10), { align: 'center' })

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(isTop ? 12 : 10)
    doc.setTextColor(...BRAND.ink)
    doc.text(match.career.name, PAGE.margin + 16, y + (isTop ? 10 : 9))

    doc.setFont('helvetica', 'normal')
    doc.setFontSize(8)
    doc.setTextColor(...BRAND.inkMuted)
    doc.text(match.career.field, PAGE.margin + 16, y + (isTop ? 15 : 14))

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(isTop ? 18 : 14)
    doc.setTextColor(...color)
    doc.text(`${match.match}%`, PAGE.w - PAGE.margin - 6, y + (isTop ? 12 : 10), {
      align: 'right',
    })

    doc.setFont('helvetica', 'normal')
    doc.setFontSize(7)
    doc.setTextColor(...BRAND.inkFaint)
    doc.text(
      `Rango: ${match.matchMin}% – ${match.matchMax}%`,
      PAGE.w - PAGE.margin - 6,
      y + (isTop ? 17 : 15),
      { align: 'right' },
    )

    doc.setFillColor(...BRAND.line)
    doc.roundedRect(PAGE.margin + 6, y + (isTop ? 20 : 18), PAGE.contentW - 12, 2.5, 1, 1, 'F')
    doc.setFillColor(...color)
    doc.roundedRect(
      PAGE.margin + 6,
      y + (isTop ? 20 : 18),
      Math.max((PAGE.contentW - 12) * (match.match / 100), 1),
      2.5,
      1,
      1,
      'F',
    )

    if (isTop) {
      doc.setFont('helvetica', 'normal')
      doc.setFontSize(8)
      doc.setTextColor(...BRAND.inkMuted)
      wrapText(doc, match.career.description, PAGE.margin + 6, y + 26, PAGE.contentW - 12, 3.8)
    } else {
      doc.setFont('helvetica', 'normal')
      doc.setFontSize(7.5)
      doc.setTextColor(...BRAND.inkMuted)
      const desc = doc.splitTextToSize(match.career.description, PAGE.contentW - 12)
      doc.text(desc.slice(0, 1), PAGE.margin + 6, y + 24)
    }

    y += cardH + 4
  }

  return y
}

export async function exportResultsPdf(results: TestResults): Promise<void> {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })
  const pageTracker = { page: 1 }

  drawHeader(doc)

  const date = new Date().toLocaleDateString('es-AR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(16)
  doc.setTextColor(...BRAND.ink)
  doc.text('Tu orientación vocacional', PAGE.margin, 32)

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9)
  doc.setTextColor(...BRAND.inkMuted)
  doc.text(`Resultados generados el ${date}`, PAGE.margin, 38)

  let y = 44
  y = drawHollandBlock(doc, results, y)
  y = drawRiasecBars(doc, results, y)
  y = drawCategories(doc, results, y)
  y = drawAnalysis(doc, results, y, pageTracker)
  drawCareers(doc, results, y, pageTracker)

  const totalPages = doc.getNumberOfPages()
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i)
    drawFooter(doc, i, totalPages)
  }

  const filename = `test-vocacional-${results.hollandCode.toLowerCase()}-${Date.now()}.pdf`
  doc.save(filename)
}
