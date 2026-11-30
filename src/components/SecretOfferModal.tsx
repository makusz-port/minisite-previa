import { useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Sparkles, X } from 'lucide-react'
import type { PreviewOffer, ProfileTheme } from '../data/profile'

interface SecretOfferModalProps {
  offer: PreviewOffer
  artistName: string
  theme: ProfileTheme
  isOpen: boolean
  onClose: () => void
}

export function SecretOfferModal({
  offer,
  artistName,
  theme,
  isOpen,
  onClose,
}: SecretOfferModalProps) {
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, onClose])

  const whatsappUrl = `https://wa.me/${offer.sellerWhatsapp}?text=${encodeURIComponent(
    `${offer.sellerPrefill} (Prévia: ${artistName} · Vibe: ${theme.name})`
  )}`

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="secret-offer-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9, y: 22 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-[28px] p-6 sm:p-7 text-white shadow-[0_32px_80px_rgba(0,0,0,0.9)] ring-1 ring-white/15"
            style={{
              background: `linear-gradient(155deg, ${theme.cardBase} 0%, ${theme.cardDeep} 70%, #120506 100%)`,
            }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar oferta"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/30 text-white/80 transition-colors hover:bg-black/50 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-lg"
              style={{ backgroundColor: theme.accentPink }}
            >
              <Sparkles className="h-5 w-5" />
            </div>

            <h2
              id="secret-offer-title"
              className="font-display mt-4 text-2xl sm:text-[26px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white"
            >
              {offer.headline}
            </h2>

            <p className="mt-3 text-[14.5px] leading-relaxed text-white/85">
              {offer.body}
            </p>

            <div className="mt-6 flex flex-col gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-white shadow-[0_12px_28px_rgba(0,0,0,0.35)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
                style={{ backgroundColor: theme.accentPink }}
              >
                {offer.ctaLabel}
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onClose}
                className="w-full py-2 text-xs font-medium text-white/60 transition-colors hover:text-white/90 cursor-pointer"
              >
                Continuar explorando a prévia
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
