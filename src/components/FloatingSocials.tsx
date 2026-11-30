import { useEffect, useRef } from 'react'
import { motion, useReducedMotion, type MotionValue } from 'framer-motion'
import gsap from 'gsap'
import type { SocialItem } from '../data/profile'
import { BrandIcon } from './BrandIcon'

interface FloatingSocialsProps {
  socials: SocialItem[]
  parallaxX: MotionValue<number>
  parallaxY: MotionValue<number>
}

export function FloatingSocials({ socials, parallaxX, parallaxY }: FloatingSocialsProps) {
  const itemsRef = useRef<(HTMLAnchorElement | null)[]>([])
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      itemsRef.current.forEach((el, index) => {
        if (!el) return
        gsap.to(el, {
          y: index % 2 === 0 ? -7 : 7,
          duration: 2.6 + index * 0.45,
          delay: index * 0.25,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        })
      })
    })

    return () => ctx.revert()
  }, [prefersReducedMotion, socials.length])

  return (
    <motion.nav
      aria-label="Redes sociais"
      style={{ x: parallaxX, y: parallaxY }}
      className="flex flex-row sm:flex-col items-center gap-3 sm:gap-3.5"
    >
      {socials.map((social, index) => (
        <motion.a
          key={social.id}
          ref={(el) => {
            itemsRef.current[index] = el
          }}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Abrir ${social.label}`}
          title={social.label}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.65, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            duration: 0.65,
            delay: 0.56 + index * 0.09,
            ease: [0.16, 1, 0.3, 1],
          }}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.12, y: -2 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
          className="group relative flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full text-white shadow-[0_14px_28px_rgba(255,138,0,0.34),0_8px_18px_rgba(0,0,0,0.65)] transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-white"
          style={{ backgroundColor: 'var(--accent-orange)' }}
        >
          {/* Specular top inner highlight for tactile 3D button feel */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white/25 via-transparent to-black/15"
          />
          <BrandIcon
            platform={social.platform}
            className="relative z-10 h-5 w-5 sm:h-6 sm:w-6 transition-transform duration-200 group-hover:scale-105"
          />
        </motion.a>
      ))}
    </motion.nav>
  )
}
