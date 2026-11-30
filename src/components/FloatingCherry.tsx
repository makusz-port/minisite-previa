import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, type MotionValue } from 'framer-motion'
import gsap from 'gsap'

interface FloatingCherryProps {
  parallaxX: MotionValue<number>
  parallaxY: MotionValue<number>
  onUnlockSecret: () => void
}

const REQUIRED_TAPS = 3

/**
 * Glossy 3D decorative cherry floating on the upper-right depth layer.
 * Interactive easter egg: tapping 3 times unlocks the secret studio offer modal.
 */
export function FloatingCherry({
  parallaxX,
  parallaxY,
  onUnlockSecret,
}: FloatingCherryProps) {
  const floatRef = useRef<HTMLDivElement>(null)
  const resetTimerRef = useRef<number | null>(null)
  const [tapCount, setTapCount] = useState(0)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion || !floatRef.current) return

    const ctx = gsap.context(() => {
      gsap.to(floatRef.current, {
        y: -18,
        duration: 2.8,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      })
      gsap.to(floatRef.current, {
        x: 7,
        rotation: 7,
        duration: 3.7,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      })
    }, floatRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current)
    }
  }, [])

  const handleTap = () => {
    if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current)

    const next = tapCount + 1
    if (next >= REQUIRED_TAPS) {
      setTapCount(0)
      onUnlockSecret()
      return
    }

    setTapCount(next)
    // Reset progress if user stops tapping for 3 seconds
    resetTimerRef.current = window.setTimeout(() => {
      setTapCount(0)
    }, 3000)
  }

  return (
    <motion.div
      style={{ x: parallaxX, y: parallaxY }}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.72, y: 24, rotate: -10 }}
      animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.9, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-auto select-none"
    >
      <div ref={floatRef} className="relative">
        <motion.button
          type="button"
          onClick={handleTap}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.08, rotate: -5 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.88, rotate: 8 }}
          transition={{ type: 'spring', stiffness: 460, damping: 18 }}
          aria-label="Cereja 3D interativa"
          title="Toque 3x 👀"
          className="relative block w-24 h-36 sm:w-32 sm:h-48 md:w-36 md:h-52 drop-shadow-[0_24px_34px_rgba(0,0,0,0.72)] cursor-pointer focus-visible:rounded-full"
        >
          <svg
            viewBox="0 0 180 250"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full overflow-visible"
          >
            <defs>
              <radialGradient
                id="cherryBody"
                cx="0"
                cy="0"
                r="1"
                gradientUnits="userSpaceOnUse"
                gradientTransform="translate(74 152) rotate(48) scale(86 82)"
              >
                <stop offset="0%" stopColor="#FF3B47" />
                <stop offset="32%" stopColor="#E10613" />
                <stop offset="68%" stopColor="#A5000C" />
                <stop offset="92%" stopColor="#5C0006" />
                <stop offset="100%" stopColor="#3B0004" />
              </radialGradient>

              <radialGradient
                id="cherryRim"
                cx="0"
                cy="0"
                r="1"
                gradientUnits="userSpaceOnUse"
                gradientTransform="translate(132 198) rotate(-140) scale(72 60)"
              >
                <stop offset="0%" stopColor="#FF5263" stopOpacity="0.65" />
                <stop offset="55%" stopColor="#B8000E" stopOpacity="0" />
              </radialGradient>

              <linearGradient id="cherryHighlight" x1="56" y1="128" x2="86" y2="174" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
                <stop offset="55%" stopColor="#FFD6DA" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#FF6B78" stopOpacity="0" />
              </linearGradient>

              <linearGradient id="cherryStem" x1="94" y1="18" x2="102" y2="136" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#8F1114" />
                <stop offset="48%" stopColor="#C8191D" />
                <stop offset="100%" stopColor="#59060A" />
              </linearGradient>

              <radialGradient id="stemDimple" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(94 128) scale(24 12)">
                <stop offset="0%" stopColor="#3A0004" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#3A0004" stopOpacity="0" />
              </radialGradient>
            </defs>

            <path
              d="M95 130 C98 92, 114 48, 128 24 C131 19, 125 14, 119 15 C115 16, 114 19, 116 22 C104 46, 89 88, 86 128 Z"
              fill="url(#cherryStem)"
            />
            <path
              d="M92 124 C95 86, 110 47, 122 23"
              stroke="#FF7D85"
              strokeOpacity="0.45"
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            <path
              d="M92 122 C116 114, 152 126, 154 166 C156 206, 126 236, 92 234 C58 236, 26 206, 28 166 C30 126, 68 114, 92 122 Z"
              fill="url(#cherryBody)"
            />
            <path
              d="M92 122 C116 114, 152 126, 154 166 C156 206, 126 236, 92 234 C58 236, 26 206, 28 166 C30 126, 68 114, 92 122 Z"
              fill="url(#cherryRim)"
            />
            <ellipse cx="92" cy="126" rx="22" ry="9" fill="url(#stemDimple)" />

            <path
              d="M66 135 C52 146, 46 164, 52 180 C55 188, 66 186, 67 176 C68 164, 73 152, 82 143 C86 138, 74 129, 66 135 Z"
              fill="url(#cherryHighlight)"
            />
            <ellipse
              cx="54"
              cy="194"
              rx="4.2"
              ry="7.5"
              transform="rotate(-14 54 194)"
              fill="#FFFFFF"
              fillOpacity="0.58"
            />
            <path
              d="M140 152 C145 168, 142 192, 128 208"
              stroke="#FF8A95"
              strokeOpacity="0.28"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </svg>

          {/* Subtle tap-progress dots only appear after first tap */}
          {tapCount > 0 && (
            <motion.span
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute -bottom-1 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-black/75 px-2 py-1 backdrop-blur-md ring-1 ring-white/15"
            >
              {[0, 1, 2].map((dot) => (
                <span
                  key={dot}
                  className={`h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
                    dot < tapCount ? 'bg-[#ff3559]' : 'bg-white/25'
                  }`}
                />
              ))}
            </motion.span>
          )}
        </motion.button>
      </div>
    </motion.div>
  )
}
