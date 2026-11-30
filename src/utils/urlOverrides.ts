import { THEME_PRESETS, type ProfileData, type ThemePresetId } from '../data/profile'

const VALID_THEMES = new Set<ThemePresetId>(Object.keys(THEME_PRESETS) as ThemePresetId[])

function sanitizeText(value: string | null, maxLen: number): string | null {
  if (!value) return null
  const cleaned = value.trim().slice(0, maxLen)
  return cleaned.length > 0 ? cleaned : null
}

function sanitizeImageUrl(value: string | null): string | null {
  if (!value) return null
  try {
    const parsed = new URL(value)
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString()
    }
    return null
  } catch {
    return null
  }
}

export interface ResolvedPreviewConfig {
  profile: ProfileData
  initialTheme: ThemePresetId
  isPersonalized: boolean
}

/**
 * Lê parâmetros da URL para personalizar a prévia em segundos para cada lead:
 * Ex: ?nome=BRUNA&handle=@bruna.nails&role=Nail%20Designer&cidade=RJ&cor=nude
 */
export function resolveProfileFromUrl(base: ProfileData): ResolvedPreviewConfig {
  if (typeof window === 'undefined') {
    return { profile: base, initialTheme: base.defaultTheme, isPersonalized: false }
  }

  const params = new URLSearchParams(window.location.search)

  const nome = sanitizeText(params.get('nome') ?? params.get('name'), 22)
  const rawHandle = sanitizeText(params.get('handle') ?? params.get('insta'), 32)
  const role = sanitizeText(params.get('role') ?? params.get('bio'), 64)
  const cidade = sanitizeText(params.get('cidade') ?? params.get('loc'), 32)
  const foto = sanitizeImageUrl(params.get('foto') ?? params.get('img'))
  const rawCor = (params.get('cor') ?? params.get('vibe') ?? params.get('theme') ?? '')
    .trim()
    .toLowerCase() as ThemePresetId

  const initialTheme: ThemePresetId = VALID_THEMES.has(rawCor) ? rawCor : base.defaultTheme

  const handle = rawHandle
    ? rawHandle.startsWith('@')
      ? rawHandle
      : `@${rawHandle}`
    : nome
      ? `@${nome.toLowerCase().replace(/[^a-z0-9]+/g, '')}.studio`
      : base.handle

  const isPersonalized = Boolean(nome || rawHandle || role || cidade || foto)

  const profile: ProfileData = {
    ...base,
    artistName: nome ? nome.toUpperCase() : base.artistName,
    handle,
    role: role ?? base.role,
    location: cidade ?? base.location,
    portraitUrl: foto ?? base.portraitUrl,
    portraitAlt: nome ? `Retrato de ${nome}` : base.portraitAlt,
  }

  return { profile, initialTheme, isPersonalized }
}
