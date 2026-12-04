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
  tokyoNight: '#1a1b26', catppuccin: '#1e1e2e', catppuccinLatte: '#eff1f5', osakaJade: '#111c18', lumon: '#16242d', miasma: '#222222', hackerman: '#0b0c16', retro82: '#05182e', matteBlack: '#121212', vantablack: '#000000', solitude: '#101315', ethereal: '#060b1e', lastHorizon: '#0c0b0c', everforest: '#2d353b', gruvbox: '#282828', kanagawa: '#1f1f28', nord: '#2e3440', ristretto: '#2c2525', rosePine: '#faf4ed', flexokiLight: '#fffcf0', lupine: '#fafafa', white: '#ffffff',
  // Removed Rex preset IDs map to the nearest standard Meridiem palette so
  // existing saved preferences remain usable after the catalog replacement.
  merlinDark: '#141414', abyssalTrench: '#141414', basaltShale: '#141414', cathode438: '#141414', cobaltFoundry: '#141414', midnightTundra: '#141414', mossCanopy: '#141414', petrolLagoon: '#141414', phosphor: '#141414', saffronDusk: '#141414', velvetNightfall: '#141414', winterFjordDark: '#141414',
  merlinLight: '#f3f1ec', chalk: '#f3f1ec', desertMirage: '#f3f1ec', mistyHarbor: '#f3f1ec', oatmealLibrary: '#f3f1ec', solstice: '#f3f1ec', wisteriaBay: '#f3f1ec',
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
  tokyoNight: 'dark', catppuccin: 'dark', catppuccinLatte: 'light', osakaJade: 'dark', lumon: 'dark', miasma: 'dark', hackerman: 'dark', retro82: 'dark', matteBlack: 'dark', vantablack: 'dark', solitude: 'dark', ethereal: 'dark', lastHorizon: 'dark', everforest: 'dark', gruvbox: 'dark', kanagawa: 'dark', nord: 'dark', ristretto: 'dark', rosePine: 'light', flexokiLight: 'light', lupine: 'light', white: 'light',
  merlinDark: 'dark', abyssalTrench: 'dark', basaltShale: 'dark', cathode438: 'dark', cobaltFoundry: 'dark', midnightTundra: 'dark', mossCanopy: 'dark', petrolLagoon: 'dark', phosphor: 'dark', saffronDusk: 'dark', velvetNightfall: 'dark', winterFjordDark: 'dark',
  merlinLight: 'light', chalk: 'light', desertMirage: 'light', mistyHarbor: 'light', oatmealLibrary: 'light', solstice: 'light', wisteriaBay: 'light',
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
