import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import gsap from 'gsap'
import {
  ArrowUpRight,
  Calendar,
  Clock,
  Gem,
  Grid2x2,
  Mail,
  Sparkles,
  X,
} from 'lucide-react'
import type { PortfolioWork, ProfileData, ProfileTheme, StudioService } from '../data/profile'
import { FloatingCherry } from './FloatingCherry'
import { FloatingEmojis3D } from './FloatingEmojis3D'
import { FloatingSocials } from './FloatingSocials'
import { FeaturedVideoCard } from './FeaturedVideoCard'
import { VideoModal } from './VideoModal'
import { SecretOfferModal } from './SecretOfferModal'

type CardTab = 'inicio' | 'servicos' | 'portfolio'

const TABS: { id: CardTab; label: string }[] = [
  { id: 'inicio', label: 'Início' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'portfolio', label: 'Portfólio' },
]

interface BioCard3DProps {
  profile: ProfileData
  theme: ProfileTheme
}

export function BioCard3D({ profile, theme }: BioCard3DProps) {
  const stageRef = useRef<HTMLDivElement>(null)
  const cardFloatRef = useRef<HTMLDivElement>(null)
  const [activeTab, setActiveTab] = useState<CardTab>('inicio')
  const [activeWork, setActiveWork] = useState<PortfolioWork | null>(null)
  const [isVideoOpen, setIsVideoOpen] = useState(false)
  const [isSecretOpen, setIsSecretOpen] = useState(false)
  const [isDesktop, setIsDesktop] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)

  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 22, mass: 0.7 })
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 22, mass: 0.7 })

  const cardRotateY = useTransform(smoothX, [-0.5, 0.5], isDesktop ? [-11, -2] : [0, 0])
  const cardRotateX = useTransform(smoothY, [-0.5, 0.5], isDesktop ? [5, -2] : [0, 0])

  const cherryX = useTransform(smoothX, [-0.5, 0.5], isDesktop ? [-26, 26] : [0, 0])
  const cherryY = useTransform(smoothY, [-0.5, 0.5], isDesktop ? [-20, 20] : [0, 0])

  const videoX = useTransform(smoothX, [-0.5, 0.5], isDesktop ? [-28, 22] : [0, 0])
  const videoY = useTransform(smoothY, [-0.5, 0.5], isDesktop ? [-16, 18] : [0, 0])

  const socialsX = useTransform(smoothX, [-0.5, 0.5], isDesktop ? [-20, 28] : [0, 0])
  const socialsY = useTransform(smoothY, [-0.5, 0.5], isDesktop ? [-22, 16] : [0, 0])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px) and (pointer: fine)')
    const sync = () => setIsDesktop(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (prefersReducedMotion || !cardFloatRef.current) return

    const ctx = gsap.context(() => {
      gsap.to(cardFloatRef.current, {
        y: -9,
        duration: 3.6,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        force3D: false,
      })
    }, cardFloatRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDesktop || prefersReducedMotion || !stageRef.current) return
    const rect = stageRef.current.getBoundingClientRect()
    const nx = (event.clientX - rect.left) / rect.width - 0.5
    const ny = (event.clientY - rect.top) / rect.height - 0.5
    pointerX.set(nx)
    pointerY.set(ny)
  }

  const handlePointerLeave = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  const buildServiceBookingUrl = (service: StudioService) =>
    `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(
      `Oi ${profile.artistName}! Vim pelo seu mini site da bio e quero agendar: ${service.name} (${service.price}).`
    )}`

  const primaryBookingUrl = `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(
    profile.whatsappPrefill
  )}`

  const secondaryLinks = profile.links.filter((item) => !item.featured).slice(0, 2)

  return (
    <motion.main
      key="studio-mode"
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35 }}
      className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-x-clip bg-black px-4 pb-24 pt-14 sm:px-6 sm:py-20"
    >
      {/* Dynamic ambient glow matching active palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-[135px] transition-all duration-500"
        style={{
          background: `radial-gradient(circle, ${theme.ambientGlow} 0%, ${theme.cardBase}44 45%, rgba(0,0,0,0) 75%)`,
        }}
      />

      {/* 3D Composition Stage */}
      <div className="stage-perspective relative z-10 w-full max-w-[392px] sm:max-w-[432px] md:max-w-[444px]">
        {/* Additional 3D Floating Beauty Emojis */}
        <FloatingEmojis3D smoothX={smoothX} smoothY={smoothY} isDesktop={isDesktop} />

        {/* Floating 3D Cherry — Upper Right (Interactive 3-tap Easter Egg) */}
        <div className="absolute -right-2 -top-6 z-30 sm:-right-16 sm:top-6 md:-right-24 md:top-10">
          <FloatingCherry
            parallaxX={cherryX}
            parallaxY={cherryY}
            onUnlockSecret={() => setIsSecretOpen(true)}
          />
        </div>

        {/* Central 3D Vertical Studio Card */}
        <motion.div
          initial={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 0, y: 36, rotateY: isDesktop ? -16 : 0 }
          }
          animate={{ opacity: 1, y: 0, rotateY: isDesktop ? -7 : 0 }}
          transition={{ duration: 0.9, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          style={
            prefersReducedMotion || !isDesktop
              ? undefined
              : {
                  rotateY: cardRotateY,
                  rotateX: cardRotateX,
                }
          }
          className="preserve-3d relative z-20"
        >
          <div ref={cardFloatRef} className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-4 -bottom-8 top-12 -z-10 rounded-[40px] bg-black/90 blur-2xl"
            />

            <article
              className="relative overflow-hidden rounded-[32px] pb-7 sm:pb-34 md:pb-38 shadow-[0_32px_70px_rgba(0,0,0,0.82),inset_0_1px_0_rgba(255,255,255,0.14)] ring-1 ring-white/10 transition-colors duration-500"
              style={{
                background: `linear-gradient(168deg, ${theme.cardBase} 0%, ${theme.cardDeep} 100%)`,
              }}
            >
              {/* Organic abstract contour overlay adapted to active palette */}
              <svg
                aria-hidden="true"
                viewBox="0 0 420 760"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-40 mix-blend-soft-light transition-all duration-500"
              >
                <path
                  d="M-30 120 C60 60, 150 180, 250 110 C340 50, 400 130, 450 90 L450 260 C350 210, 260 320, 160 270 C70 225, 20 310, -30 280 Z"
                  fill={theme.cardBlobLight}
                />
                <path
                  d="M-40 460 C70 390, 180 510, 290 450 C370 405, 420 470, 460 440 L460 690 C360 640, 240 740, 130 670 C50 620, 10 690, -40 660 Z"
                  fill={theme.cardBlobDark}
                />
              </svg>

              {/* TOP: Hero Portrait + Availability Pill + Overlaid Editorial Display Name */}
              <header className="relative pt-0">
                <motion.div
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.9, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="relative h-[270px] sm:h-[290px] w-full overflow-hidden"
                >
                  <img
                    src={profile.portraitUrl}
                    alt={profile.portraitAlt}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="portrait-mask-fade h-full w-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/45 to-transparent"
                  />

                  {/* Live Studio Availability Pill */}
                  <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-black/70 px-3 py-1.5 text-[11px] font-semibold text-white/95 ring-1 ring-white/15">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{profile.availability}</span>
                  </div>
                </motion.div>

                <motion.div
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 -mt-14 px-6 text-center"
                >
                  <h1
                    className="font-display text-[3rem] sm:text-[3.4rem] font-extrabold uppercase leading-[0.88] tracking-[-0.04em] drop-shadow-[0_8px_20px_rgba(20,4,8,0.65)] transition-colors duration-300 break-words"
                    style={{ color: theme.displayTitleColor }}
                  >
                    {profile.artistName}
                  </h1>
                  <p className="mt-2 text-[13px] font-medium tracking-[0.01em] text-white/90">
                    {profile.role}
                  </p>
                  <p className="mt-0.5 text-[11.5px] font-medium text-white/65">
                    {profile.handle} · {profile.location}
                  </p>
                </motion.div>
              </header>

              {/* STUDIO NAVIGATION TABS (What separates a real mini-site from a Linktree) */}
              <div className="relative z-10 mt-5 px-5 sm:px-6">
                <div
                  role="tablist"
                  aria-label="Seções do estúdio"
                  className="grid grid-cols-3 rounded-full bg-black/38 p-1 ring-1 ring-white/14"
                >
                  {TABS.map((tab) => {
                    const isSelected = activeTab === tab.id
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative rounded-full py-2 text-[12.5px] font-semibold transition-colors cursor-pointer ${
                          isSelected ? 'text-white' : 'text-white/65 hover:text-white/90'
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="studio-tab-pill"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-full shadow-md"
                            style={{ backgroundColor: theme.accentPink }}
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* TAB CONTENT AREA */}
              <div className="relative z-10 mt-4 px-5 sm:px-6 min-h-[268px]">
                <AnimatePresence mode="wait">
                  {/* TAB 1: INÍCIO — Booking CTA + Mini Lookbook Strip + 2 Bento Tiles */}
                  {activeTab === 'inicio' && (
                    <motion.div
                      key="tab-inicio"
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="flex flex-col gap-3.5"
                    >
                      {/* Primary Hero Booking Button */}
                      <motion.a
                        href={primaryBookingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={prefersReducedMotion ? undefined : { scale: 1.02, y: -1 }}
                        whileTap={prefersReducedMotion ? undefined : { scale: 0.975 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                        className="group flex min-h-[54px] w-full items-center justify-between gap-3 rounded-full px-4 py-3 text-white shadow-[0_12px_26px_rgba(20,4,8,0.38),inset_0_1px_0_rgba(255,255,255,0.26)]"
                        style={{ backgroundColor: theme.accentPink }}
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-black/18">
                          <Calendar className="h-[18px] w-[18px]" strokeWidth={2} />
                        </span>
                        <span className="flex-1 text-center text-[15px] font-bold tracking-[-0.01em]">
                          Agendar horário no WhatsApp
                        </span>
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white/80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white">
                          <ArrowUpRight className="h-4 w-4" strokeWidth={2.3} />
                        </span>
                      </motion.a>

                      {/* Mini Visual Lookbook Strip (immediate proof on screen 1) */}
                      <div>
                        <div className="mb-2 flex items-center justify-between px-1">
                          <span className="text-[11.5px] font-semibold text-white/80">
                            Trabalhos recentes
                          </span>
                          <button
                            type="button"
                            onClick={() => setActiveTab('portfolio')}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-white/75 hover:text-white cursor-pointer"
                          >
                            Ver todos
                            <Grid2x2 className="h-3 w-3" />
                          </button>
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                          {profile.portfolio.slice(0, 3).map((work) => (
                            <motion.button
                              key={work.id}
                              type="button"
                              onClick={() => setActiveWork(work)}
                              whileHover={prefersReducedMotion ? undefined : { scale: 1.04, y: -2 }}
                              whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                              className="group relative aspect-[4/4.3] overflow-hidden rounded-[16px] bg-black/30 ring-1 ring-white/15 cursor-pointer"
                            >
                              <img
                                src={work.imageUrl}
                                alt={work.title}
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-108"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                              <span className="absolute bottom-1.5 left-2 right-2 truncate text-left text-[10.5px] font-semibold text-white">
                                {work.title}
                              </span>
                            </motion.button>
                          ))}
                        </div>
                      </div>

                      {/* 2-Column Editorial Action Tiles (instead of monotonous Linktree rows) */}
                      <div className="grid grid-cols-2 gap-2.5">
                        {secondaryLinks.map((link, idx) => {
                          const Icon = idx === 0 ? Gem : Mail
                          const isExternal = link.url.startsWith('http')
                          return (
                            <motion.a
                              key={link.id}
                              href={link.url}
                              target={isExternal ? '_blank' : undefined}
                              rel={isExternal ? 'noopener noreferrer' : undefined}
                              whileHover={prefersReducedMotion ? undefined : { scale: 1.025, y: -1.5 }}
                              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                              className="group flex flex-col justify-between rounded-[20px] bg-black/34 p-3.5 text-left ring-1 ring-white/14 transition-colors hover:bg-black/44"
                            >
                              <div className="flex items-center justify-between">
                                <span
                                  className="flex h-8 w-8 items-center justify-center rounded-full text-white"
                                  style={{ backgroundColor: theme.accentPink }}
                                >
                                  <Icon className="h-4 w-4" />
                                </span>
                                <ArrowUpRight className="h-3.5 w-3.5 text-white/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                              </div>
                              <div className="mt-3">
                                <p className="text-[13px] font-bold leading-tight text-white">
                                  {link.label}
                                </p>
                                {link.sublabel && (
                                  <p className="mt-0.5 text-[11px] font-medium text-white/65">
                                    {link.sublabel}
                                  </p>
                                )}
                              </div>
                            </motion.a>
                          )
                        })}
                      </div>
                    </motion.div>
                  )}

                  {/* TAB 2: SERVIÇOS — Interactive Studio Menu with Direct Pre-filled Booking */}
                  {activeTab === 'servicos' && (
                    <motion.div
                      key="tab-servicos"
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="flex flex-col gap-2.5"
                    >
                      {profile.services.map((service) => (
                        <div
                          key={service.id}
                          className="flex items-center justify-between gap-3 rounded-[20px] bg-black/34 px-4 py-3 ring-1 ring-white/12"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <p className="truncate text-[13.5px] font-bold text-white">
                                {service.name}
                              </p>
                              {service.highlight && (
                                <Sparkles
                                  className="h-3.5 w-3.5 shrink-0"
                                  style={{ color: theme.accentOrange }}
                                />
                              )}
                            </div>
                            <div className="mt-0.5 flex items-center gap-2 text-[11.5px] text-white/68">
                              <span className="inline-flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {service.duration}
                              </span>
                              <span>·</span>
                              <span className="font-semibold text-white/90">{service.price}</span>
                            </div>
                          </div>

                          <motion.a
                            href={buildServiceBookingUrl(service)}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
                            whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
                            className="shrink-0 rounded-full px-3.5 py-2 text-[11.5px] font-bold text-white shadow-md"
                            style={{ backgroundColor: theme.accentPink }}
                          >
                            Agendar
                          </motion.a>
                        </div>
                      ))}
                    </motion.div>
                  )}

                  {/* TAB 3: PORTFÓLIO — 2x2 Visual Showcase Grid with Tap-to-Zoom */}
                  {activeTab === 'portfolio' && (
                    <motion.div
                      key="tab-portfolio"
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="grid grid-cols-2 gap-2.5"
                    >
                      {profile.portfolio.map((work) => (
                        <motion.button
                          key={work.id}
                          type="button"
                          onClick={() => setActiveWork(work)}
                          whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -2 }}
                          whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                          className="group relative aspect-[4/3.6] overflow-hidden rounded-[18px] bg-black/30 text-left ring-1 ring-white/15 cursor-pointer"
                        >
                          <img
                            src={work.imageUrl}
                            alt={work.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-108"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                          <span className="absolute right-2 top-2 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-semibold text-white/90 backdrop-blur-md">
                            {work.tag}
                          </span>
                          <p className="absolute bottom-2 left-2.5 right-2.5 truncate text-[12px] font-bold text-white">
                            {work.title}
                          </p>
                        </motion.button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* MOBILE-INTEGRATED BOTTOM */}
              <div className="relative z-10 mt-6 px-5 sm:hidden">
                <FeaturedVideoCard
                  video={profile.featuredVideo}
                  parallaxX={videoX}
                  parallaxY={videoY}
                  onOpen={() => setIsVideoOpen(true)}
                />
                <div className="mt-5 flex justify-center">
                  <FloatingSocials
                    socials={profile.socials}
                    parallaxX={socialsX}
                    parallaxY={socialsY}
                  />
                </div>
              </div>
            </article>
          </div>
        </motion.div>

        {/* DESKTOP / TABLET FLOATING OVERLAY: Featured Video Card (Bottom Left) */}
        <div className="hidden sm:block absolute -bottom-6 -left-14 md:-left-24 z-30">
          <FeaturedVideoCard
            video={profile.featuredVideo}
            parallaxX={videoX}
            parallaxY={videoY}
            onOpen={() => setIsVideoOpen(true)}
          />
        </div>

        {/* DESKTOP / TABLET FLOATING OVERLAY: Circular Social Icons (Bottom Right) */}
        <div className="hidden sm:block absolute -right-16 md:-right-22 bottom-8 z-30">
          <FloatingSocials
            socials={profile.socials}
            parallaxX={socialsX}
            parallaxY={socialsY}
          />
        </div>
      </div>

      {/* Portfolio Work Lightbox */}
      <AnimatePresence>
        {activeWork && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeWork.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveWork(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm overflow-hidden rounded-[26px] bg-[#140708] ring-1 ring-white/15 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveWork(null)}
                aria-label="Fechar foto"
                className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md hover:bg-black/80 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={activeWork.imageUrl}
                alt={activeWork.title}
                className="aspect-[4/4.2] w-full object-cover"
              />
              <div className="flex items-center justify-between gap-3 p-4">
                <div>
                  <p className="text-sm font-bold text-white">{activeWork.title}</p>
                  <p className="text-xs text-white/65">{activeWork.tag} · {profile.artistName}</p>
                </div>
                <a
                  href={`https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(
                    `Oi ${profile.artistName}! Amei o trabalho "${activeWork.title}" no seu portfólio e quero agendar!`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-white"
                  style={{ backgroundColor: theme.accentPink }}
                >
                  Quero esse
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Video Modal */}
      <VideoModal
        video={profile.featuredVideo}
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
      />

      {/* Secret 3-Tap Cherry Offer Modal */}
      <SecretOfferModal
        offer={profile.previewOffer}
        artistName={profile.artistName}
        theme={theme}
        isOpen={isSecretOpen}
        onClose={() => setIsSecretOpen(false)}
      />
    </motion.main>
  )
}
