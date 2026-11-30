import { useEffect, useRef } from 'react'
import { motion, useReducedMotion, type MotionValue } from 'framer-motion'
import gsap from 'gsap'
import { Play } from 'lucide-react'
import type { FeaturedVideo } from '../data/profile'

interface FeaturedVideoCardProps {
  video: FeaturedVideo
  parallaxX: MotionValue<number>
  parallaxY: MotionValue<number>
  onOpen: () => void
}

export function FeaturedVideoCard({
  video,
  parallaxX,
  parallaxY,
  onOpen,
}: FeaturedVideoCardProps) {
  const floatRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion || !floatRef.current) return

    const ctx = gsap.context(() => {
      gsap.to(floatRef.current, {
        y: -8,
        duration: 3.8,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      })
    }, floatRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <motion.div
      style={{ x: parallaxX, y: parallaxY }}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 28, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.85, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
      className="w-full sm:w-[270px] md:w-[292px]"
    >
      <div ref={floatRef}>
        <motion.button
          type="button"
          onClick={onOpen}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.035, y: -3 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 360, damping: 24 }}
          aria-label={`Reproduzir vídeo em destaque: ${video.title}`}
          className="group relative block w-full aspect-[16/10.5] overflow-hidden rounded-[20px] bg-[#1a0d0e] text-left shadow-[0_24px_48px_rgba(0,0,0,0.75),0_4px_14px_rgba(0,0,0,0.45)] ring-1 ring-white/12 cursor-pointer"
        >
          <img
            src={video.thumbnailUrl}
            alt={video.title}
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />

          {/* Warm sunset/editorial cinematic gradient wash for contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-amber-500/10"
          />

          {/* Duration pill top-right */}
          <span className="absolute right-3 top-3 rounded-full bg-black/55 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-white/90 backdrop-blur-md">
            {video.duration}
          </span>

          {/* Centered solid white circular play button matching the reference */}
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 flex h-13 w-13 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#ff8a00] shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-out group-hover:scale-110"
          >
            <Play className="h-5 w-5 fill-current translate-x-[1.5px]" />
          </span>

          {/* Bottom-left short title */}
          <div className="absolute inset-x-0 bottom-0 px-4 pb-3.5 pt-6">
            <p className="text-[15px] font-semibold leading-tight tracking-[-0.01em] text-white drop-shadow-sm">
              {video.title}
            </p>
            <p className="mt-0.5 text-[11.5px] font-medium text-white/75">
              {video.subtitle}
            </p>
          </div>
        </motion.button>
      </div>
    </motion.div>
  )
}
