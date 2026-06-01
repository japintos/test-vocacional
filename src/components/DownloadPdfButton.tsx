import { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, Loader2 } from 'lucide-react'
import type { TestResults } from '../types'
import { exportResultsPdf } from '../utils/exportResultsPdf'

interface DownloadPdfButtonProps {
  results: TestResults
}

export function DownloadPdfButton({ results }: DownloadPdfButtonProps) {
  const [isExporting, setIsExporting] = useState(false)

  async function handleDownload() {
    if (isExporting) return
    setIsExporting(true)
    try {
      await exportResultsPdf(results)
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <motion.button
      whileHover={isExporting ? {} : { scale: 1.02 }}
      whileTap={isExporting ? {} : { scale: 0.98 }}
      onClick={handleDownload}
      disabled={isExporting}
      className="btn btn-primary !min-h-11 !px-5 !text-sm"
    >
      {isExporting ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Generando PDF…
        </>
      ) : (
        <>
          <Download className="h-4 w-4" />
          Descargar PDF
        </>
      )}
    </motion.button>
  )
}
