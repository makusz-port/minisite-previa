import {
  siInstagram,
  siTiktok,
  siYoutube,
  siWhatsapp,
  siSpotify,
  type SimpleIcon,
} from 'simple-icons'
import type { SocialPlatform } from '../data/profile'

const ICON_MAP: Record<SocialPlatform, SimpleIcon> = {
  instagram: siInstagram,
  tiktok: siTiktok,
  youtube: siYoutube,
  whatsapp: siWhatsapp,
  spotify: siSpotify,
}

interface BrandIconProps {
  platform: SocialPlatform
  className?: string
}

/**
 * Renders official brand SVG paths directly from `simple-icons`.
 */
export function BrandIcon({ platform, className = 'w-5 h-5' }: BrandIconProps) {
  const icon = ICON_MAP[platform]

  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d={icon.path} />
    </svg>
  )
}
