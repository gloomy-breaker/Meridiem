import { nativeTheme } from 'electron'

// The themes in src/renderer/src/themes.ts, reduced to the two facts the main
// process needs before the renderer exists: the window background (so a cold
// launch doesn't flash white for dark-theme users) and the light/dark kind for
// nativeTheme. Keep in sync with themes.ts when adding a theme.
const THEME_BG: Record<string, string> = {
  octarineDark: '#141414',
  warmPaperLight: '#f3f1ec',
  midnightSlate: '#12161c',
  sageMist: '#eef1ea',
  solarizedWarmLight: '#f7f1e3',
  merlinDark: '#111018', merlinLight: '#f5f1f8', abyssalTrench: '#06101a', basaltShale: '#151719', cathode438: '#071310', chalk: '#f7f6f1', cobaltFoundry: '#10151c', desertMirage: '#f4ead8', midnightTundra: '#0e141b', mistyHarbor: '#edf2f1', mossCanopy: '#111812', oatmealLibrary: '#f2eadb', petrolLagoon: '#0c1618', phosphor: '#07130d', saffronDusk: '#1b1510', solstice: '#f7f1e2', velvetNightfall: '#17121c', winterFjordDark: '#0d151c', wisteriaBay: '#f1edf5',
  // Retired theme ids are still mapped so an old settings.json paints the right
  // colour before the renderer migrates it to the current palette.
  octarineLight: '#f3f1ec',
  light: '#f3f1ec',
  dark: '#141414',
  githubDark: '#141414',
  plainWhite: '#f3f1ec',
  plainBlack: '#141414',
  sepia: '#f3f1ec',
  ocean: '#141414',
  forest: '#f3f1ec'
}

const THEME_KIND: Record<string, 'light' | 'dark'> = {
  octarineDark: 'dark',
  warmPaperLight: 'light',
  midnightSlate: 'dark',
  sageMist: 'light',
  solarizedWarmLight: 'light',
  merlinDark: 'dark', merlinLight: 'light', abyssalTrench: 'dark', basaltShale: 'dark', cathode438: 'dark', chalk: 'light', cobaltFoundry: 'dark', desertMirage: 'light', midnightTundra: 'dark', mistyHarbor: 'light', mossCanopy: 'dark', oatmealLibrary: 'light', petrolLagoon: 'dark', phosphor: 'dark', saffronDusk: 'dark', solstice: 'light', velvetNightfall: 'dark', winterFjordDark: 'dark', wisteriaBay: 'light',
  octarineLight: 'light',
  light: 'light',
  dark: 'dark',
  githubDark: 'dark',
  plainWhite: 'light',
  plainBlack: 'dark',
  sepia: 'light',
  ocean: 'dark',
  forest: 'light'
}

function systemKind(): 'light' | 'dark' {
  return nativeTheme.shouldUseDarkColors ? 'dark' : 'light'
}

export function themeBackground(id: string | undefined): string {
  if (id === 'system') return systemKind() === 'dark' ? '#141414' : '#f3f1ec'
  return THEME_BG[id ?? 'octarineDark'] ?? THEME_BG.octarineDark
}

export function themeKind(id: string | undefined): 'light' | 'dark' {
  if (id === 'system') return systemKind()
  return THEME_KIND[id ?? 'octarineDark'] ?? 'dark'
}
