import { useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ExternalLink, Play, X } from 'lucide-react'
import type { FeaturedVideo } from '../data/profile'

interface VideoModalProps {
  video: FeaturedVideo
  isOpen: boolean
  onClose: () => void
}

export function VideoModal({ video, isOpen, onClose }: VideoModalProps) {
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl overflow-hidden rounded-[26px] bg-[#140708] ring-1 ring-white/15 shadow-[0_32px_80px_rgba(0,0,0,0.85)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4">
              <div>
                <h2 id="video-modal-title" className="text-base font-bold text-white">
                  {video.title}
                </h2>
                <p className="text-xs text-white/65">{video.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar prévia do vídeo"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Video preview area */}
            <div className="relative aspect-video w-full overflow-hidden bg-black">
              {video.embedUrl ? (
                <iframe
                  src={video.embedUrl}
                  title={video.title}
                  className="h-full w-full"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <>
                  <img
                    src={video.thumbnailUrl}
                    alt={video.title}
                    className="h-full w-full object-cover opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#ff3559] shadow-xl">
                      <Play className="h-7 w-7 fill-current translate-x-[2px]" />
                    </span>
                    <p className="max-w-xs text-sm text-white/85">
                      Prévia demonstrativa. Conecte um Reel, YouTube ou vídeo MP4 em{' '}
                      <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-white">
                        src/data/profile.ts
                      </code>
                      .
                    </p>
                  </div>
                </>
              )}
            </div>

            {/* Footer action */}
            <div className="flex items-center justify-between gap-3 px-5 py-4">
              <span className="text-xs font-medium text-white/55">Duração {video.duration}</span>
              <a
                href={video.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white transition-transform hover:scale-[1.03] active:scale-[0.97]"
                style={{ backgroundColor: 'var(--accent-pink)' }}
              >
                Assistir completo
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
