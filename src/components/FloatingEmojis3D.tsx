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

const FLUENT_BASE = 'https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets'

const FLOATING_EMOJIS: FloatingEmojiSpec[] = [
  {
    id: 'nail-polish',
    src: `${FLUENT_BASE}/Nail%20polish/Default/3D/nail_polish_3d_default.png`,
    alt: 'Esmalte 3D',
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
    id: 'sparkles',
    src: `${FLUENT_BASE}/Sparkles/3D/sparkles_3d.png`,
    alt: 'Brilhos 3D',
    positionClass: 'left-4 -top-5 sm:-left-10 sm:-top-8 md:-left-14 md:-top-10 z-30',
    sizeClass: 'w-11 h-11 sm:w-14 sm:h-14 md:w-16 md:h-16',
    depth: 24,
    floatY: -14,
    floatX: -7,
    rotate: 14,
    duration: 2.5,
    delay: 0.55,
  },
  {
    id: 'lipstick',
    src: `${FLUENT_BASE}/Lipstick/3D/lipstick_3d.png`,
    alt: 'Batom 3D',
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
    id: 'gem',
    src: `${FLUENT_BASE}/Gem%20stone/3D/gem_stone_3d.png`,
    alt: 'Diamante 3D',
    positionClass: '-right-2 top-[44%] sm:-right-18 sm:top-[44%] md:-right-26 md:top-[42%] z-30',
    sizeClass: 'w-11 h-11 sm:w-16 sm:h-16 md:w-18 md:h-18',
    depth: 36,
    floatY: -20,
    floatX: 10,
    rotate: -16,
    duration: 2.9,
    delay: 0.68,
  },
  {
    id: 'kiss',
    src: `${FLUENT_BASE}/Kiss%20mark/3D/kiss_mark_3d.png`,
    alt: 'Beijo 3D',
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
