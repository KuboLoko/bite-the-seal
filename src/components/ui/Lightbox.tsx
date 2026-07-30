import { useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import type { GalleryImage } from '@/types/content'

interface LightboxCopy {
  closeLabel: string
  prevLabel: string
  nextLabel: string
  counterLabel: (current: number, total: number) => string
}

interface LightboxProps {
  images: GalleryImage[]
  alts: Record<string, string>
  index: number | null
  onClose: () => void
  onNavigate: (index: number) => void
  copy: LightboxCopy
}

export function Lightbox({ images, alts, index, onClose, onNavigate, copy }: LightboxProps) {
  const shouldReduceMotion = useReducedMotion()
  const isOpen = index !== null
  const image = isOpen ? images[index] : null

  useEffect(() => {
    if (!isOpen) return

    document.body.style.overflow = 'hidden'

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') onNavigate((index! + 1) % images.length)
      if (event.key === 'ArrowLeft') onNavigate((index! - 1 + images.length) % images.length)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, index, images.length, onClose, onNavigate])

  return (
    <>
      {isOpen && image && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={copy.counterLabel(index! + 1, images.length)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.2 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-void/96 p-4 backdrop-blur-sm sm:p-10"
          onClick={onClose}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.closeLabel}
            className="absolute top-5 right-5 text-3xl leading-none text-ink-muted transition-colors hover:text-brass-bright"
          >
            &times;
          </button>

          <img
            key={image.id}
            src={image.src}
            alt={alts[image.id] ?? ''}
            className="max-h-full max-w-full rounded-lg object-contain"
            onClick={(event) => event.stopPropagation()}
          />

          {images.length > 1 && (
            <>
              <button
                type="button"
                aria-label={copy.prevLabel}
                onClick={(event) => {
                  event.stopPropagation()
                  onNavigate((index! - 1 + images.length) % images.length)
                }}
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full p-3 text-2xl text-ink-muted transition-colors hover:text-brass-bright sm:left-6"
              >
                &larr;
              </button>
              <button
                type="button"
                aria-label={copy.nextLabel}
                onClick={(event) => {
                  event.stopPropagation()
                  onNavigate((index! + 1) % images.length)
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-3 text-2xl text-ink-muted transition-colors hover:text-brass-bright sm:right-6"
              >
                &rarr;
              </button>
              <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-sm text-ink-faint">
                {copy.counterLabel(index! + 1, images.length)}
              </p>
            </>
          )}
        </motion.div>
      )}
    </>
  )
}
