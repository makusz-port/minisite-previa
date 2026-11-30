export type LinkIconName =
  | 'calendar'
  | 'sparkles'
  | 'gem'
  | 'mail'
  | 'message-circle'
  | 'play'
  | 'arrow-up-right'
  | 'award'

export type SocialPlatform = 'instagram' | 'tiktok' | 'youtube' | 'whatsapp' | 'spotify'

export type ThemePresetId = 'cereja' | 'nude' | 'chrome'

export interface BioLink {
  id: string
  label: string
  sublabel?: string
  url: string
  icon: LinkIconName
  featured?: boolean
}

export interface StudioService {
  id: string
  name: string
  category: 'Nails' | 'Lashes'
  duration: string
  price: string
  highlight?: boolean
}

export interface PortfolioWork {
  id: string
  title: string
  tag: string
  imageUrl: string
}

export interface SocialItem {
  id: string
  platform: SocialPlatform
  label: string
  url: string
}

export interface FeaturedVideo {
  title: string
  subtitle: string
  duration: string
  thumbnailUrl: string
  embedUrl?: string
  externalUrl: string
}

export interface ProfileTheme {
  id: ThemePresetId
  name: string
  swatch: string
  canvas: string
  cardBase: string
  cardDeep: string
  cardBlobLight: string
  cardBlobDark: string
  ambientGlow: string
  accentPink: string
  accentOrange: string
  displayTitleColor: string
}

export interface PreviewOffer {
  headline: string
  body: string
  ctaLabel: string
  /** Seu WhatsApp (com DDI + DDD) para receber as leads que clicarem na oferta secreta */
  sellerWhatsapp: string
  sellerPrefill: string
}

export interface ProfileData {
  artistName: string
  handle: string
  role: string
  location: string
  availability: string
  portraitUrl: string
  portraitAlt: string
  commercialEmail: string
  whatsappNumber: string
  whatsappPrefill: string
  defaultTheme: ThemePresetId
  links: BioLink[]
  services: StudioService[]
  portfolio: PortfolioWork[]
  socials: SocialItem[]
  featuredVideo: FeaturedVideo
  previewOffer: PreviewOffer
}

/**
 * 3 PALETAS DE "PROVADOR DE ESMALTE" (trocáveis ao vivo ou via ?cor=cereja|nude|chrome)
 */
export const THEME_PRESETS: Record<ThemePresetId, ProfileTheme> = {
  cereja: {
    id: 'cereja',
    name: 'Cereja Gloss',
    swatch: '#ff3559',
    canvas: '#000000',
    cardBase: '#7c1414',
    cardDeep: '#580a0c',
    cardBlobLight: '#c92329',
    cardBlobDark: '#440507',
    ambientGlow: 'rgba(255, 53, 89, 0.42)',
    accentPink: '#ff3559',
    accentOrange: '#ff8a00',
    displayTitleColor: '#ff3b5c',
  },
  nude: {
    id: 'nude',
    name: 'Nude Luxo',
    swatch: '#c88b68',
    canvas: '#000000',
    cardBase: '#452820',
    cardDeep: '#26130e',
    cardBlobLight: '#734435',
    cardBlobDark: '#1c0d09',
    ambientGlow: 'rgba(216, 152, 108, 0.36)',
    accentPink: '#b87252',
    accentOrange: '#d49a52',
    displayTitleColor: '#f2c7a8',
  },
  chrome: {
    id: 'chrome',
    name: 'Barbie Chrome',
    swatch: '#e838a5',
    canvas: '#000000',
    cardBase: '#4c1049',
    cardDeep: '#29062a',
    cardBlobLight: '#8a1f82',
    cardBlobDark: '#1c031d',
    ambientGlow: 'rgba(232, 56, 165, 0.42)',
    accentPink: '#e62e98',
    accentOrange: '#9333ea',
    displayTitleColor: '#ff66c4',
  },
}

/**
 * ÁREA CENTRALIZADA DE DADOS (100% EDITÁVEL)
 * Personalização rápida por URL: ?nome=BRUNA&handle=@bruna.nails&cor=nude
 */
export const profileData: ProfileData = {
  artistName: 'VALENTINA',
  handle: '@valentina.atelier',
  role: 'Nail & Lash Designer · Beauty Creator',
  location: 'São Paulo, BR',
  availability: 'Agenda aberta · Próxima vaga amanhã',
  portraitUrl:
    'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=960&q=85',
  portraitAlt: 'Retrato editorial de Valentina — Nail e Lash Designer',
  commercialEmail: 'parcerias@valentinaatelier.demo',
  whatsappNumber: '5511999990000',
  whatsappPrefill: 'Oi! Vim pelo seu mini site da bio e quero agendar um horário.',
  defaultTheme: 'cereja',
  links: [
    {
      id: 'agendar',
      label: 'Agendar horário no WhatsApp',
      url: 'https://wa.me/5511999990000?text=Oi!%20Vim%20pelo%20seu%20mini%20site%20da%20bio%20e%20quero%20agendar%20um%20hor%C3%A1rio.',
      icon: 'calendar',
      featured: true,
    },
    {
      id: 'mentoria',
      label: 'Curso Gel & Lash',
      sublabel: 'Lista VIP aberta',
      url: 'https://youtube.com',
      icon: 'gem',
    },
    {
      id: 'comercial',
      label: 'Publis & Marcas',
      sublabel: 'Mídia kit',
      url: 'mailto:parcerias@valentinaatelier.demo?subject=Parceria%20Comercial',
      icon: 'mail',
    },
  ],
  services: [
    {
      id: 'gel',
      name: 'Alongamento em Gel',
      category: 'Nails',
      duration: '2h',
      price: 'R$ 190',
      highlight: true,
    },
    {
      id: 'volume-brasileiro',
      name: 'Volume Brasileiro',
      category: 'Lashes',
      duration: '1h45',
      price: 'R$ 175',
    },
    {
      id: 'fox-eyes',
      name: 'Cílios Fox Eyes',
      category: 'Lashes',
      duration: '2h',
      price: 'R$ 210',
    },
    {
      id: 'blindagem',
      name: 'Blindagem + Esmaltação',
      category: 'Nails',
      duration: '1h15',
      price: 'R$ 120',
    },
  ],
  portfolio: [
    {
      id: 'w1',
      title: 'Gel Cereja',
      tag: 'Nails',
      imageUrl:
        'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=640&q=80',
    },
    {
      id: 'w2',
      title: 'Francesinha Slim',
      tag: 'Nails',
      imageUrl:
        'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=640&q=80',
    },
    {
      id: 'w3',
      title: 'Fox Eyes Wispy',
      tag: 'Lashes',
      imageUrl:
        'https://i.pinimg.com/originals/b7/e0/f1/b7e0f1fbf8117723ef631801ba6b7cd9.jpg',
    },
    {
      id: 'w4',
      title: 'Gel Cromado',
      tag: 'Nails',
      imageUrl:
        'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=640&q=80',
    },
  ],
  socials: [
    {
      id: 'instagram',
      platform: 'instagram',
      label: 'Instagram',
      url: 'https://instagram.com',
    },
    {
      id: 'tiktok',
      platform: 'tiktok',
      label: 'TikTok',
      url: 'https://tiktok.com',
    },
    {
      id: 'youtube',
      platform: 'youtube',
      label: 'YouTube',
      url: 'https://youtube.com',
    },
  ],
  featuredVideo: {
    title: 'Atelier on film',
    subtitle: 'Bastidores · Gel Polish & Fox Eyes',
    duration: '0:42',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85',
    externalUrl: 'https://www.instagram.com/reels/',
  },
  previewOffer: {
    headline: 'Você achou o detalhe secreto.',
    body: 'Imagina sua cliente abrindo uma bio assim antes mesmo de pedir horário. Monto o seu mini site personalizado — com suas fotos, sua paleta, menu de serviços e agendamento direto — pronto em até 48h.',
    ctaLabel: 'Quero o meu personalizado',
    sellerWhatsapp: '5511999990000',
    sellerPrefill:
      'Oi! Testei a prévia do mini site (e achei o segredo da cereja 👀) — quero saber como faço o meu!',
  },
}
