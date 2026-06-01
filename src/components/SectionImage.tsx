import { motion } from 'framer-motion'
import type { SectionImageKey } from '../data/images'
import { imageAlt } from '../data/images'
import { useLazyImage } from '../hooks/useLazyImage'

interface SectionImageProps {
  /** Clave para carga diferida (recomendado) */
  imageKey?: SectionImageKey
  /** URL directa si ya está resuelta */
  src?: string | null
  alt?: string
  variant?: 'hero' | 'banner' | 'card' | 'compact'
  className?: string
  priority?: boolean
}

const overlayByVariant = {
  hero: 'from-white/92 via-white/35 to-transparent',
  banner: 'from-white/88 via-white/45 to-white/5',
  card: 'from-white via-white/65 to-transparent',
  compact: 'from-white/80 via-white/30 to-transparent',
}

const aspectByVariant = {
  hero: 'aspect-[4/3] sm:aspect-[5/4]',
  banner: 'aspect-[21/9] sm:aspect-[3/1]',
  card: 'aspect-[2.2/1] sm:aspect-[2.5/1]',
  compact: 'aspect-[3/1] sm:aspect-[4/1]',
}

export function SectionImage({
  imageKey,
  src: srcProp,
  alt: altProp,
  variant = 'card',
  className = '',
  priority = false,
}: SectionImageProps) {
  const lazy = useLazyImage(imageKey ?? null)
  const src = srcProp ?? lazy.src
  const loading = imageKey ? lazy.loading && !srcProp : !src
  const alt = altProp ?? (imageKey ? imageAlt[imageKey] : '')

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: loading ? 0.6 : 1 }}
      transition={{ duration: 0.35 }}
      className={`relative overflow-hidden rounded-xl bg-surface-muted ring-1 ring-line/60 ${aspectByVariant[variant]} ${className}`}
    >
      {loading && (
        <div
          className="absolute inset-0 animate-pulse bg-linear-to-r from-surface-muted via-white to-surface-muted"
          aria-hidden="true"
        />
      )}

      {src && (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      )}

      <div
        className={`pointer-events-none absolute inset-0 bg-linear-to-t ${overlayByVariant[variant]}`}
        aria-hidden="true"
      />
    </motion.div>
  )
}
