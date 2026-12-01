import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useTransform, type MotionValue } from 'framer-motion'
import gsap from 'gsap'

interface FloatingEmojiSpec {
  id: string
  src: string
  alt: string
  /** Positioning classes around the central 3D stage */
  positionClass: string
  sizeClass: string
  /** Parallax depth multiplier (higher = closer to viewer) */
  depth: number
  /** GSAP motion signature */
  floatY: number
  floatX: number
  rotate: number
  duration: number
  delay: number
}

const APPLE_BASE = 'https://cdn.jsdelivr.net/gh/iamcal/emoji-data@master/img-apple-160'

const FLOATING_EMOJIS: FloatingEmojiSpec[] = [
  {
    id: 'nail-polish',
    src: `${APPLE_BASE}/1f485.png`,
    alt: 'Esmalte',
    positionClass: '-left-3 top-14 sm:-left-20 sm:top-16 md:-left-28 md:top-20 z-30',
    sizeClass: 'w-14 h-14 sm:w-20 sm:h-20 md:w-22 md:h-22',
    depth: 32,
    floatY: -18,
    floatX: 9,
    rotate: -12,
    duration: 3.1,
    delay: 0.42,
  },
  {
    id: 'lipstick',
    src: `${APPLE_BASE}/1f484.png`,
    alt: 'Batom',
    positionClass: '-left-3 top-[52%] sm:-left-22 sm:top-[48%] md:-left-32 md:top-[46%] z-30',
    sizeClass: 'w-12 h-12 sm:w-18 sm:h-18 md:w-20 md:h-20',
    depth: 28,
    floatY: 16,
    floatX: -8,
    rotate: 11,
    duration: 3.6,
    delay: 0.62,
  },
  {
    id: 'kiss',
    src: `${APPLE_BASE}/1f48b.png`,
    alt: 'Beijo',
    positionClass: 'right-4 -bottom-4 sm:-right-10 sm:-bottom-8 md:-right-14 md:-bottom-10 z-30 hidden sm:block',
    sizeClass: 'w-12 h-12 sm:w-15 sm:h-15 md:w-17 md:h-17',
    depth: 26,
    floatY: 14,
    floatX: 8,
    rotate: 10,
    duration: 3.3,
    delay: 0.74,
  },
]

interface SingleEmojiProps {
  spec: FloatingEmojiSpec
  smoothX: MotionValue<number>
  smoothY: MotionValue<number>
  isDesktop: boolean
}

function FloatingEmojiItem({ spec, smoothX, smoothY, isDesktop }: SingleEmojiProps) {
  const floatRef = useRef<HTMLDivElement>(null)
  const [hidden, setHidden] = useState(false)
  const [spinCount, setSpinCount] = useState(0)
  const prefersReducedMotion = useReducedMotion()

  const parallaxX = useTransform(smoothX, [-0.5, 0.5], isDesktop ? [-spec.depth, spec.depth] : [0, 0])
  const parallaxY = useTransform(smoothY, [-0.5, 0.5], isDesktop ? [-spec.depth * 0.75, spec.depth * 0.75] : [0, 0])

  useEffect(() => {
    if (prefersReducedMotion || !floatRef.current) return

    const ctx = gsap.context(() => {
      gsap.to(floatRef.current, {
        y: spec.floatY,
        duration: spec.duration,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      })

      gsap.to(floatRef.current, {
        x: spec.floatX,
        rotation: spec.rotate,
        duration: spec.duration * 1.28,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      })
    }, floatRef)

    return () => ctx.revert()
  }, [prefersReducedMotion, spec.duration, spec.floatX, spec.floatY, spec.rotate])

  if (hidden) return null

  return (
    <motion.div
      style={{ x: parallaxX, y: parallaxY }}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.45, y: 26 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.85, delay: spec.delay, ease: [0.16, 1, 0.3, 1] }}
      className={`absolute select-none ${spec.positionClass}`}
    >
      <div ref={floatRef}>
        <motion.button
          type="button"
          onClick={() => setSpinCount((c) => c + 1)}
          animate={prefersReducedMotion ? undefined : { rotate: spinCount * 360 }}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.22, rotate: spec.rotate * -0.8 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.85 }}
          transition={{ type: 'spring', stiffness: 320, damping: 16 }}
          aria-label={spec.alt}
          className={`block ${spec.sizeClass} cursor-pointer drop-shadow-[0_18px_24px_rgba(0,0,0,0.72)] focus-visible:rounded-full`}
        >
          <img
            src={spec.src}
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
            draggable={false}
            onError={() => setHidden(true)}
            className="h-full w-full object-contain pointer-events-none"
          />
        </motion.button>
      </div>
    </motion.div>
  )
}

interface FloatingEmojis3DProps {
  smoothX: MotionValue<number>
  smoothY: MotionValue<number>
  isDesktop: boolean
}

export function FloatingEmojis3D({ smoothX, smoothY, isDesktop }: FloatingEmojis3DProps) {
  return (
    <>
      {FLOATING_EMOJIS.map((spec) => (
        <FloatingEmojiItem
          key={spec.id}
          spec={spec}
          smoothX={smoothX}
          smoothY={smoothY}
          isDesktop={isDesktop}
        />
      ))}
    </>
  )
}
