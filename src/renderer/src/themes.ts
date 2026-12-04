export interface ThemeDef {
  id: string
  label: string
  /** `system` follows macOS and resolves to light/dark at apply time. */
  kind: 'light' | 'dark' | 'system'
  vars: Record<string, string>
  swatches?: string[]
}

/** Shared warm shadows: never a cold blue-grey, always a breath of brown. */
const DARK_SHADOWS = {
  '--shadow-sm': '0 1px 2px rgba(0, 0, 0, 0.28), 0 1px 3px rgba(0, 0, 0, 0.18)',
  '--shadow-md': '0 4px 14px rgba(0, 0, 0, 0.34), 0 1px 4px rgba(0, 0, 0, 0.22)',
  '--shadow-lg': '0 20px 56px rgba(0, 0, 0, 0.52), 0 6px 18px rgba(0, 0, 0, 0.3)',
  '--shadow-popover': '0 14px 38px rgba(0, 0, 0, 0.46), 0 3px 10px rgba(0, 0, 0, 0.26)',
  '--shadow-focus': '0 0 0 2.5px rgba(217, 119, 66, 0.32)'
}

const LIGHT_SHADOWS = {
  '--shadow-sm': '0 1px 2px rgba(62, 48, 34, 0.05), 0 1px 3px rgba(62, 48, 34, 0.04)',
  '--shadow-md': '0 4px 14px rgba(62, 48, 34, 0.09), 0 1px 4px rgba(62, 48, 34, 0.05)',
  '--shadow-lg': '0 20px 56px rgba(62, 48, 34, 0.18), 0 6px 18px rgba(62, 48, 34, 0.08)',
  '--shadow-popover': '0 14px 38px rgba(62, 48, 34, 0.16), 0 3px 10px rgba(62, 48, 34, 0.07)',
  '--shadow-focus': '0 0 0 2.5px rgba(200, 100, 50, 0.22)'
}

interface Palette {
  bg: string
  panel: string
  text: string
  muted: string
  accent: string
  border: string
  /** Editor/body tint, usually a step off the panel. */
  code: string
  quote: string
  isDark: boolean
}

/**
 * Every named preset is a complete palette, not a partial one. The renderer
 * reads these tokens directly, and a missing editor token used to fall back to
 * the browser's default colour (usually black on a dark paper).
 */
function paletteVars(p: Palette): Record<string, string> {
  const { isDark } = p
  return {
    // Surfaces
    '--bg': p.bg,
    '--bg-canvas': p.panel,
    '--bg-sidebar': p.bg,
    '--bg-elevated': p.panel,
    '--panel-bg': p.panel,
    '--sidebar-bg': p.bg,
    '--agent-bg': p.bg,
    '--surface-elevated': p.panel,
    '--paper': p.panel,
    '--card-bg': p.panel,
    '--canvas': p.panel,
    '--elevated': p.panel,
    '--app-bg': p.bg,
    '--control-bg': isDark ? mixHex(p.panel, p.text, 0.07) : mixHex(p.bg, p.panel, 0.62),
    '--control-hover': isDark ? mixHex(p.panel, p.text, 0.12) : mixHex(p.bg, p.panel, 0.82),
    '--control-text': isDark ? p.text : mixHex(p.text, p.panel, 0.12),
    '--field-bg': isDark ? mixHex(p.panel, p.text, 0.05) : mixHex(p.panel, p.bg, 0.5),
    '--field-line': isDark ? mixHex(p.border, p.text, 0.1) : mixHex(p.border, p.bg, 0.4),

    // Text
    '--text': p.text,
    '--text-2': isDark ? mixHex(p.text, p.muted, 0.35) : mixHex(p.text, p.bg, 0.1),
    '--muted': p.muted,
    '--muted-2': isDark ? mixHex(p.muted, p.text, 0.3) : mixHex(p.muted, p.text, 0.2),
    '--muted-3': isDark ? mixHex(p.muted, p.panel, 0.4) : mixHex(p.muted, p.panel, 0.45),

    // Accent & status
    '--accent': p.accent,
    '--accent-soft': rgba(p.accent, 0.13),
    '--accent-soft-2': rgba(p.accent, 0.22),
    '--accent-ink': isDark ? '#1b1310' : '#fffaf5',
    '--ok': isDark ? '#7fa06a' : '#5c8a4c',
    '--warn': isDark ? '#d8a14a' : '#b47d24',
    '--danger': isDark ? '#cf6f5c' : '#b85442',
    '--user-bubble': isDark ? mixHex(p.panel, p.text, 0.16) : mixHex(p.panel, p.text, 0.1),

    // Lines & fills
    '--border': p.border,
    '--border-strong': mixHex(p.border, p.text, isDark ? 0.18 : 0.12),
    '--hairline': p.border,
    '--code-bg': p.code,
    '--code-text': p.text,
    '--hover-bg': rgba(p.text, isDark ? 0.055 : 0.05),
    '--active-bg': rgba(p.text, isDark ? 0.085 : 0.085),
    '--selected-bg': rgba(p.accent, 0.18),

    // Editor
    '--selection': rgba(p.accent, isDark ? 0.26 : 0.2),
    '--cursor': p.text,
    '--md-heading': isDark ? mixHex(p.text, '#ffffff', 0.18) : mixHex(p.text, '#000000', 0.15),
    '--md-strong': isDark ? mixHex(p.text, '#ffffff', 0.3) : '#121110',
    '--md-em': p.text,
    '--md-link': p.accent,
    '--md-url': isDark ? mixHex(p.accent, p.text, 0.25) : mixHex(p.accent, '#000000', 0.18),
    '--md-quote': p.muted,
    '--md-list': p.text,
    '--md-meta': p.muted,
    '--md-keyword': p.accent,
    '--md-code': isDark ? mixHex(p.accent, p.text, 0.35) : mixHex(p.accent, '#000000', 0.28),
    '--quote-bg': p.quote,
    '--quote-border': p.border,
    '--divider-bg': p.border,
    ...(isDark ? DARK_SHADOWS : LIGHT_SHADOWS)
  }
}

/**
 * Octarine — the app's visual system.
 *
 * The five Meridiem palettes stay deliberately calm. Omarchy quattro presets
 * below add bolder terminal color signatures while sharing the same tokens.
 */
export const THEMES: ThemeDef[] = [
  {
    id: 'system',
    label: 'Follow macOS System',
    kind: 'system',
    vars: {}
  },
  {
    id: 'octarineDark',
    label: 'Octarine Dark',
    kind: 'dark',
    vars: paletteVars({
      bg: '#141414',
      panel: '#191919',
      text: '#e6e5e3',
      muted: '#8a8986',
      accent: '#d97742',
      border: '#282828',
      code: '#201f1e',
      quote: '#1d1c1b',
      isDark: true
    }),
    swatches: ['#cf6f5c', '#d8a14a', '#7fa06a', '#6faeac', '#7f9cc4', '#b58ab5', '#d97742']
  },
  {
    id: 'warmPaperLight',
    label: 'Warm Paper Light',
    kind: 'light',
    vars: paletteVars({
      bg: '#f3f1ec',
      panel: '#faf9f6',
      text: '#1f1f1e',
      muted: '#787671',
      accent: '#c86432',
      border: '#e4e1da',
      code: '#efede6',
      quote: '#f4f1ea',
      isDark: false
    }),
    swatches: ['#b85442', '#b47d24', '#5c8a4c', '#438c88', '#627fa9', '#9772a0', '#c86432']
  },
  {
    id: 'midnightSlate',
    label: 'Midnight Slate',
    kind: 'dark',
    vars: paletteVars({
      bg: '#12161c',
      panel: '#171c24',
      text: '#dfe4ea',
      muted: '#7d8794',
      accent: '#7f9cc4',
      border: '#242c37',
      code: '#1b222b',
      quote: '#1a212a',
      isDark: true
    }),
    swatches: ['#cf6f5c', '#d8a14a', '#7fa06a', '#65abb5', '#7f9cc4', '#b58ab5', '#7f9cc4']
  },
  {
    id: 'sageMist',
    label: 'Sage Mist',
    kind: 'light',
    vars: paletteVars({
      bg: '#eef1ea',
      panel: '#f7f8f3',
      text: '#232a22',
      muted: '#6f786c',
      accent: '#6f8f63',
      border: '#dde2d6',
      code: '#e9ede4',
      quote: '#f0f3ea',
      isDark: false
    }),
    swatches: ['#b85442', '#b47d24', '#5c8a4c', '#4b9188', '#6686ad', '#9974a2', '#6f8f63']
  },
  {
    id: 'solarizedWarmLight',
    label: 'Solarized Warm Light',
    kind: 'light',
    vars: paletteVars({
      bg: '#f7f1e3',
      panel: '#fdf8ec',
      text: '#3b3226',
      muted: '#8a7a63',
      accent: '#b58900',
      border: '#e8ddc6',
      code: '#f2ead8',
      quote: '#f6efdf',
      isDark: false
    }),
    swatches: ['#b85442', '#b47d24', '#5c8a4c', '#4f8f91', '#5f82a0', '#9b7593', '#b58900']
  }
]

/** Built-in Omarchy quattro palettes. The seven swatches are the named hues
 * from each colors.toml (red, yellow, green, cyan, blue, magenta, accent). */
const OMARCHY_PALETTES = [
  { id: 'tokyoNight', name: 'Tokyo Night', kind: 'dark', bg: '#1a1b26', fg: '#c0caf5', accent: '#7aa2f7', selection: '#292e42', hues: ['#f7768e', '#e0af68', '#9ece6a', '#449dab', '#7aa2f7', '#ad8ee6'] },
  { id: 'catppuccin', name: 'Catppuccin', kind: 'dark', bg: '#1e1e2e', fg: '#cdd6f4', accent: '#89b4fa', selection: '#45475a', hues: ['#f38ba8', '#f9e2af', '#a6e3a1', '#94e2d5', '#89b4fa', '#f5c2e7'] },
  { id: 'catppuccinLatte', name: 'Catppuccin Latte', kind: 'light', bg: '#eff1f5', fg: '#4c4f69', accent: '#1e66f5', selection: '#ccd0da', hues: ['#d20f39', '#df8e1d', '#40a02b', '#179299', '#1e66f5', '#ea76cb'] },
  { id: 'osakaJade', name: 'Osaka Jade', kind: 'dark', bg: '#111c18', fg: '#c1c497', accent: '#509475', selection: '#32473b', hues: ['#ff5345', '#459451', '#549e6a', '#2dd5b7', '#509475', '#d2689c'] },
  { id: 'lumon', name: 'Lumon', kind: 'dark', bg: '#16242d', fg: '#d6e2ee', accent: '#8bc9eb', selection: '#243d56', hues: ['#4d86b0', '#6fa4c9', '#5e95bc', '#b4e4f6', '#6fb8e3', '#8bc9eb'] },
  { id: 'miasma', name: 'Miasma', kind: 'dark', bg: '#222222', fg: '#c2c2b0', accent: '#78824b', selection: '#383838', hues: ['#685742', '#b36d43', '#5f875f', '#c9a554', '#78824b', '#bb7744'] },
  { id: 'hackerman', name: 'Hackerman', kind: 'dark', bg: '#0b0c16', fg: '#ddf7ff', accent: '#82fb9c', selection: '#1f253a', hues: ['#50f872', '#50f7d4', '#4fe88f', '#7cf8f7', '#829dd4', '#86a7df'] },
  { id: 'retro82', name: 'Retro 82', kind: 'dark', bg: '#05182e', fg: '#f4e6d2', accent: '#faa968', selection: '#134e5a', hues: ['#f85525', '#e97b3c', '#028391', '#8cbfb8', '#3f8f8a', '#3f8f8a'] },
  { id: 'matteBlack', name: 'Matte Black', kind: 'dark', bg: '#121212', fg: '#eaeaea', accent: '#e68e0d', selection: '#2a2a2a', hues: ['#d35f5f', '#b91c1c', '#ffc107', '#bebebe', '#e68e0d', '#d35f5f'] },
  { id: 'vantablack', name: 'Vantablack', kind: 'dark', bg: '#000000', fg: '#e5e5e5', accent: '#8d8d8d', selection: '#1a1a1a', hues: ['#a4a4a4', '#cecece', '#b6b6b6', '#b0b0b0', '#8d8d8d', '#9b9b9b'] },
  { id: 'solitude', name: 'Solitude', kind: 'dark', bg: '#101315', fg: '#d8dee2', accent: '#798186', selection: '#343d41', hues: ['#565d60', '#d9dbdc', '#9fa5a9', '#707070', '#798186', '#aeaeae'] },
  { id: 'ethereal', name: 'Ethereal', kind: 'dark', bg: '#060b1e', fg: '#e2e8f0', accent: '#7d82d9', selection: '#252e56', hues: ['#ed5b5a', '#e9bb4f', '#92a593', '#a3bfd1', '#7d82d9', '#c89dc1'] },
  { id: 'lastHorizon', name: 'Last Horizon', kind: 'dark', bg: '#0c0b0c', fg: '#e8dedc', accent: '#b59790', selection: '#584e51', hues: ['#c38b7b', '#6b5e73', '#87a9b0', '#a5a0b6', '#b59790', '#c4d8e2'] },
  { id: 'everforest', name: 'Everforest', kind: 'dark', bg: '#2d353b', fg: '#d3c6aa', accent: '#7fbbb3', selection: '#3d484d', hues: ['#e67e80', '#dbbc7f', '#a7c080', '#83c092', '#7fbbb3', '#d699b6'] },
  { id: 'gruvbox', name: 'Gruvbox', kind: 'dark', bg: '#282828', fg: '#ebdbb2', accent: '#83a598', selection: '#504945', hues: ['#ea6962', '#d8a657', '#a9b665', '#89b482', '#7daea3', '#d3869b'] },
  { id: 'kanagawa', name: 'Kanagawa', kind: 'dark', bg: '#1f1f28', fg: '#dcd7ba', accent: '#7e9cd8', selection: '#363646', hues: ['#c34043', '#c0a36e', '#76946a', '#6a9589', '#7e9cd8', '#957fb8'] },
  { id: 'nord', name: 'Nord', kind: 'dark', bg: '#2e3440', fg: '#eceff4', accent: '#88c0d0', selection: '#434c5e', hues: ['#bf616a', '#ebcb8b', '#a3be8c', '#88c0d0', '#81a1c1', '#b48ead'] },
  { id: 'ristretto', name: 'Ristretto', kind: 'dark', bg: '#2c2525', fg: '#e6d9db', accent: '#f38d70', selection: '#403e41', hues: ['#fd6883', '#f9cc6c', '#adda78', '#85dacc', '#f38d70', '#a8a9eb'] },
  { id: 'rosePine', name: 'Rosé Pine', kind: 'light', bg: '#faf4ed', fg: '#575279', accent: '#56949f', selection: '#dfdad9', hues: ['#b4637a', '#ea9d34', '#286983', '#d7827e', '#56949f', '#907aa9'] },
  { id: 'flexokiLight', name: 'Flexoki Light', kind: 'light', bg: '#fffcf0', fg: '#100f0f', accent: '#205ea6', selection: '#cecdc3', hues: ['#d14d41', '#d0a215', '#879a39', '#3aa99f', '#205ea6', '#ce5d97'] },
  { id: 'lupine', name: 'Lupine', kind: 'light', bg: '#fafafa', fg: '#18181b', accent: '#3264eb', selection: '#d0d0d0', hues: ['#c900c4', '#026fde', '#4a2fd0', '#0c67de', '#3264eb', '#8a4ad7'] },
  { id: 'white', name: 'White', kind: 'light', bg: '#ffffff', fg: '#000000', accent: '#6e6e6e', selection: '#c0c0c0', hues: ['#2a2a2a', '#4a4a4a', '#3a3a3a', '#3e3e3e', '#1a1a1a', '#2e2e2e'] }
] as const

function omarchyThemeVars(p: typeof OMARCHY_PALETTES[number]): { vars: Record<string, string>; swatches: string[] } {
  const dark = p.kind === 'dark'
  const panel = dark ? mixHex(p.bg, p.fg, 0.045) : mixHex(p.bg, p.fg, 0.035)
  const muted = mixHex(p.fg, p.bg, 0.45)
  const border = dark ? mixHex(p.bg, p.fg, 0.16) : mixHex(p.bg, p.fg, 0.12)
  const vars = paletteVars({ bg: p.bg, panel, text: p.fg, muted, accent: p.accent, border, code: p.selection, quote: panel, isDark: dark })
  const sidebar = dark ? (p.bg === '#000000' ? mixHex(p.bg, p.fg, 0.04) : mixHex(p.bg, '#000000', 0.1)) : mixHex(p.bg, p.accent, 0.025)
  vars['--bg'] = p.bg
  vars['--bg-canvas'] = p.bg
  vars['--bg-sidebar'] = sidebar
  vars['--bg-elevated'] = p.selection
  vars['--text-primary'] = p.fg
  vars['--text-muted'] = muted
  vars['--panel-bg'] = p.bg
  vars['--sidebar-bg'] = sidebar
  vars['--agent-bg'] = sidebar
  vars['--surface-elevated'] = p.selection
  vars['--paper'] = p.bg
  vars['--card-bg'] = p.bg
  vars['--canvas'] = p.bg
  vars['--elevated'] = p.selection
  vars['--selection'] = p.selection
  return { vars, swatches: [...p.hues, p.accent] }
}

for (const p of OMARCHY_PALETTES) {
  const palette = omarchyThemeVars(p)
  THEMES.push({ id: p.id, label: p.name, kind: p.kind, vars: palette.vars, swatches: palette.swatches })
}

export const DEFAULT_THEME = 'octarineDark'

export type ResolvedTheme = ThemeDef & { kind: 'light' | 'dark' }

/** Older ids stay readable so a saved theme never resets unexpectedly. */
const LEGACY_IDS: Record<string, string> = {
  octarineLight: 'warmPaperLight',
  // The replaced Rex presets still need a sensible palette when an older
  // settings file opens after this catalog update.
  merlinDark: 'octarineDark', abyssalTrench: 'octarineDark', basaltShale: 'octarineDark',
  cathode438: 'octarineDark', cobaltFoundry: 'octarineDark', midnightTundra: 'octarineDark',
  mossCanopy: 'octarineDark', petrolLagoon: 'octarineDark', phosphor: 'octarineDark',
  saffronDusk: 'octarineDark', velvetNightfall: 'octarineDark', winterFjordDark: 'octarineDark',
  merlinLight: 'warmPaperLight', chalk: 'warmPaperLight', desertMirage: 'warmPaperLight',
  mistyHarbor: 'warmPaperLight', oatmealLibrary: 'warmPaperLight', solstice: 'warmPaperLight',
  wisteriaBay: 'warmPaperLight'
}

export function getTheme(id: string): ThemeDef {
  const resolved = LEGACY_IDS[id] ?? id
  return THEMES.find((t) => t.id === resolved) ?? THEMES.find((t) => t.id === DEFAULT_THEME)!
}

export function nextTheme(currentId: string): ThemeDef {
  const idx = THEMES.findIndex((t) => t.id === getTheme(currentId).id)
  return THEMES[(idx + 1) % THEMES.length]
}

/** The concrete light/dark palette a theme id means right now. */
export function resolveTheme(id: string): ResolvedTheme {
  const theme = getTheme(id)
  if (theme.kind !== 'system') return theme as ResolvedTheme
  const dark =
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : false
  return getTheme(dark ? 'octarineDark' : 'warmPaperLight') as ResolvedTheme
}

// ---- derived tokens -------------------------------------------------------
function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '')
  const v = h.length === 3 ? h.split('').map((c) => c + c).join('') : h
  return [parseInt(v.slice(0, 2), 16), parseInt(v.slice(2, 4), 16), parseInt(v.slice(4, 6), 16)]
}

function rgba(hex: string, alpha: number): string {
  const [r, g, b] = hexToRgb(hex)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

function mixHex(a: string, b: string, t: number): string {
  const [r1, g1, b1] = hexToRgb(a)
  const [r2, g2, b2] = hexToRgb(b)
  const mix = (x: number, y: number): number => Math.round(x + (y - x) * t)
  const to2 = (n: number): string => n.toString(16).padStart(2, '0')
  return `#${to2(mix(r1, r2))}${to2(mix(g1, g2))}${to2(mix(b1, b2))}`
}

function luminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex)
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255
}

function deriveTokens(v: Record<string, string>): Record<string, string> {
  const bg = v['--bg'] ?? '#141414'
  const panel = v['--panel-bg'] ?? '#191919'
  const text = v['--text'] ?? '#e6e5e3'
  const muted = v['--muted'] ?? '#8a8986'
  const accent = v['--accent'] ?? '#d97742'
  const border = v['--border'] ?? '#282828'
  const codeBg = v['--code-bg'] ?? panel
  const isDark = luminance(bg) < 0.5
  const backdrop = isDark ? mixHex(bg, '#000000', 0.4) : mixHex(bg, '#000000', 0.055)
  const clear = (color: string): string => {
    const [r1, g1, b1] = hexToRgb(color)
    const [r2, g2, b2] = hexToRgb(backdrop)
    const far = Math.max(Math.abs(r1 - r2), Math.abs(g1 - g2), Math.abs(b1 - b2))
    return far >= 15 ? color : mixHex(backdrop, text, 0.06)
  }
  return {
    '--bg-canvas': panel,
    '--bg-sidebar': bg,
    '--bg-elevated': isDark ? mixHex(panel, text, 0.09) : mixHex(panel, text, 0.06),
    '--text-2': text,
    '--muted-2': muted,
    '--muted-3': mixHex(muted, panel, 0.45),
    '--sidebar-bg': bg,
    '--agent-bg': bg,
    '--surface-elevated': panel,
    '--canvas': panel,
    '--paper': isDark ? clear(panel) : panel,
    '--card-bg': panel,
    '--elevated': mixHex(panel, text, isDark ? 0.09 : 0.06),
    '--app-bg': backdrop,
    '--hover-bg': rgba(text, isDark ? 0.055 : 0.045),
    '--active-bg': rgba(text, isDark ? 0.085 : 0.075),
    '--accent-soft': rgba(accent, 0.12),
    '--accent-soft-2': rgba(accent, 0.2),
    '--accent-ink': isDark ? '#1b1310' : '#fffaf5',
    '--user-bubble': isDark ? mixHex(panel, text, 0.16) : text,
    '--selected-bg': v['--selection'] ?? rgba(accent, 0.15),
    '--border-strong': mixHex(border, text, 0.22),
    '--hairline': border,
    '--code-bg-elevated': codeBg,
    '--control-bg': isDark ? mixHex(panel, text, 0.07) : mixHex(bg, panel, 0.62),
    '--control-hover': isDark ? mixHex(panel, text, 0.12) : mixHex(bg, panel, 0.82),
    '--control-text': isDark ? text : mixHex(text, panel, 0.12),
    '--field-bg': rgba(text, isDark ? 0.06 : 0.035),
    '--field-line': rgba(text, isDark ? 0.12 : 0.075)
  }
}

export function applyTheme(id: string): ResolvedTheme {
  const theme = resolveTheme(id)
  const root = document.documentElement
  root.style.colorScheme = theme.kind === 'dark' ? 'dark' : 'light'
  const all = { ...deriveTokens(theme.vars), ...theme.vars }
  for (const [key, value] of Object.entries(all)) {
    root.style.setProperty(key, value)
  }
  // Keep the user's choice (`system` included) as the identity, but publish the
  // resolved palette so every descendant can branch on the real appearance.
  root.dataset.theme = getTheme(id).id
  root.dataset.themeKind = theme.kind
  return theme
}
