import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import type { ProfileData } from '../data/profile'

interface BoringLinktreeViewProps {
  profile: ProfileData
  onSwitchToStudio: () => void
}

/**
 * Modo "Antes: Linktree comum" — deixa explícito o contraste entre uma lista genérica
 * e o Mini Site 3D personalizado.
 */
export function BoringLinktreeView({ profile, onSwitchToStudio }: BoringLinktreeViewProps) {
  const prefersReducedMotion = useReducedMotion()

  const slug = profile.handle.replace(/^@/, '')

  return (
    <motion.main
      key="linktree-mode"
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="flex min-h-[100dvh] w-full flex-col items-center justify-center bg-[#f3f3f1] px-4 pb-28 pt-10 text-[#1f2937]"
      style={{ fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif' }}
    >
      {/* Clear comparison banner */}
      <div className="mb-7 max-w-[380px] rounded-2xl border border-neutral-300 bg-white px-4 py-3 text-center shadow-sm">
        <p className="text-[13px] font-semibold text-neutral-800">
          Antes: como fica num Linktree comum
        </p>
        <p className="mt-0.5 text-[12px] text-neutral-500">
          Mesma foto e mesmos links, mas sem identidade visual.
        </p>
      </div>

      <div className="w-full max-w-[380px] text-center">
        <img
          src={profile.portraitUrl}
          alt={profile.portraitAlt}
          className="mx-auto h-20 w-20 rounded-full object-cover object-top grayscale-[35%] border border-neutral-300"
        />

        <h1 className="mt-3 text-[17px] font-bold tracking-normal text-neutral-800">
          {profile.handle}
        </h1>
        <p className="mt-1 text-[13px] text-neutral-500">{profile.role}</p>

        <ul className="mt-6 flex flex-col gap-3">
          {profile.links.map((link) => (
            <li key={link.id}>
              <a
                href={link.url}
                target={link.url.startsWith('http') ? '_blank' : undefined}
                rel={link.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="block w-full rounded-md border border-neutral-300 bg-neutral-200/80 px-4 py-3.5 text-[14px] font-medium text-neutral-700 transition-colors hover:bg-neutral-300/70"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-[12px] text-neutral-400">linktr.ee/{slug}</p>

        {/* Big obvious CTA to jump back and feel the transformation */}
        <button
          type="button"
          onClick={onSwitchToStudio}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-[13px] font-semibold text-white shadow-lg transition-transform hover:scale-[1.03] active:scale-[0.97] cursor-pointer"
        >
          <Sparkles className="h-4 w-4 text-[#ff3559]" />
          Ver a diferença no Novo Mini Site
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </motion.main>
  )
}
