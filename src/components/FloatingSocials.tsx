import type { MotionValue } from 'framer-motion'
import type { SocialItem } from '../data/profile'
import { BrandIcon } from './BrandIcon'

interface FloatingSocialsProps {
  socials: SocialItem[]
  /**
   * Kept in the props for compatibility with BioCard3D call sites, but
   * intentionally NOT applied: the social icons are static now — no
   * parallax drift, no GSAP floating loop, no hover/tap scaling.
   */
  parallaxX: MotionValue<number>
  parallaxY: MotionValue<number>
}

export function FloatingSocials({ socials }: FloatingSocialsProps) {
  return (
    <nav
      aria-label="Redes sociais"
      className="flex flex-row sm:flex-col items-center gap-3 sm:gap-3.5"
    >
      {socials.map((social) => (
        <a
          key={social.id}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Abrir ${social.label}`}
          title={social.label}
          className="group relative flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full text-white shadow-[0_10px_24px_rgba(0,0,0,0.45)] focus-visible:ring-2 focus-visible:ring-white"
          style={{ backgroundColor: 'var(--accent-orange)' }}
        >
          {/* Specular top inner highlight for tactile 3D button feel */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white/25 via-transparent to-black/15"
          />
          <BrandIcon
            platform={social.platform}
            className="relative z-10 h-5 w-5 sm:h-6 sm:w-6"
          />
        </a>
      ))}
    </nav>
  )
}
