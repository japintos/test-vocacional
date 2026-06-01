import { useEffect, useState } from 'react'
import type { SectionImageKey } from '../data/images'
import { imageLoaders } from '../data/images'

export function useLazyImage(imageKey: SectionImageKey | null) {
  const [src, setSrc] = useState<string | null>(null)
  const [loading, setLoading] = useState(Boolean(imageKey))

  useEffect(() => {
    if (!imageKey) {
      setSrc(null)
      setLoading(false)
      return
    }

    let cancelled = false
    setLoading(true)

    imageLoaders[imageKey]()
      .then((mod) => {
        if (!cancelled) {
          setSrc(mod.default)
          setLoading(false)
        }
      })
      .catch(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [imageKey])

  return { src, loading }
}
