import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeftRight, Sparkles } from 'lucide-react'
import { BioCard3D } from './components/BioCard3D'
import { BoringLinktreeView } from './components/BoringLinktreeView'
import { profileData, THEME_PRESETS, type ThemePresetId } from './data/profile'
import { resolveProfileFromUrl } from './utils/urlOverrides'

type ViewMode = 'studio' | 'linktree'

const PRESET_LIST = Object.values(THEME_PRESETS)

export function App() {
  const { profile, initialTheme } = useMemo(() => resolveProfileFromUrl(profileData), [])
  const [themeId, setThemeId] = useState<ThemePresetId>(initialTheme)
  const [viewMode, setViewMode] = useState<ViewMode>('studio')
  const [hasCompared, setHasCompared] = useState(false)

  const activeTheme = THEME_PRESETS[themeId]

  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--bg-canvas', activeTheme.canvas)
    root.style.setProperty('--card-base', activeTheme.cardBase)
    root.style.setProperty('--card-deep', activeTheme.cardDeep)
    root.style.setProperty('--accent-pink', activeTheme.accentPink)
    root.style.setProperty('--accent-orange', activeTheme.accentOrange)
  }, [activeTheme])

  useEffect(() => {
    document.title = `${profile.artistName} — ${profile.role}`
  }, [profile.artistName, profile.role])

  const handleToggleCompare = () => {
    setHasCompared(true)
    setViewMode((prev) => (prev === 'studio' ? 'linktree' : 'studio'))
  }

  return (
    <div className="relative min-h-[100dvh] w-full">
      {/* Main View: Studio 3D vs Boring Linktree Reality-Check */}
      <AnimatePresence mode="wait">
        {viewMode === 'studio' ? (
          <BioCard3D key="studio" profile={profile} theme={activeTheme} />
        ) : (
          <BoringLinktreeView
            key="linktree"
            profile={profile}
            onSwitchToStudio={() => setViewMode('studio')}
          />
        )}
      </AnimatePresence>

      {/* Intuitive Bottom Floating Preview Dock */}
      <div
        role="region"
        aria-label="Controles da prévia"
        className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2.5 rounded-full bg-black/85 px-3 py-2 text-white shadow-[0_14px_38px_rgba(0,0,0,0.8)] backdrop-blur-xl ring-1 ring-white/15 max-w-[calc(100vw-24px)]"
      >
        {/* Nail-polish Color Switcher (only shown in Studio mode) */}
        {viewMode === 'studio' && (
          <div
            className="flex items-center gap-2 pr-2.5 border-r border-white/15"
            role="group"
            aria-label="Testar paleta de cores"
          >
            <span className="hidden sm:inline text-[11px] font-medium text-white/55">
              Cor:
            </span>
            <div className="flex items-center gap-1.5">
              {PRESET_LIST.map((preset) => {
                const isActive = preset.id === themeId
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setThemeId(preset.id)}
                    aria-label={`Vibe ${preset.name}`}
                    aria-pressed={isActive}
                    title={`Testar cor: ${preset.name}`}
                    className={`h-6 w-6 rounded-full transition-transform duration-200 cursor-pointer ${
                      isActive
                        ? 'scale-110 ring-2 ring-white ring-offset-2 ring-offset-black'
                        : 'opacity-70 hover:opacity-100 hover:scale-105'
                    }`}
                    style={{ backgroundColor: preset.swatch }}
                  />
                )
              })}
            </div>
          </div>
        )}

        {/* Single crystal-clear action button for Before/After comparison */}
        <motion.button
          type="button"
          onClick={handleToggleCompare}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          className="relative inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[12px] font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
          style={{
            backgroundColor: viewMode === 'studio' ? 'rgba(255,255,255,0.12)' : activeTheme.accentPink,
          }}
        >
          {viewMode === 'studio' ? (
            <>
              <ArrowLeftRight className="h-3.5 w-3.5 text-white/85" />
              <span>Comparar com Linktree</span>
              {!hasCompared && (
                <span
                  aria-hidden="true"
                  className="ml-0.5 flex h-2 w-2 rounded-full bg-[#ff8a00] animate-pulse"
                />
              )}
            </>
          ) : (
            <>
              <Sparkles className="h-3.5 w-3.5" />
              <span>Voltar pro Novo Mini Site</span>
            </>
          )}
        </motion.button>
      </div>
    </div>
  )
}

export default App
