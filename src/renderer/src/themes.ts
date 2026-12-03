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
    '--glass': rgba(p.panel, isDark ? 0.86 : 0.9),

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
 * Follow the system, or pick one of five low-contrast presets. Structure comes
 * from neutral surfaces and one hairline; the single saturated colour is the
 * accent and it is reserved for things you can act on. Nothing is pure black or
 * pure white.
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
    })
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
    })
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
    })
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
    })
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
    })
  }
]

/** Rex-inspired terminal palettes. The four colors from the installed Rex
 * catalog are copied exactly; the requested labels absent from this Rex build
 * use the closest matching catalog palette as a stable local fallback. */
const REX_PALETTES: Array<{ name: string; kind: 'dark' | 'light'; bg: string; fg: string; selection: string; ansi: string[]; accentIndex: number }> = [
  { name: 'Merlin Dark', kind: 'dark', bg: '#111018', fg: '#e5e0ef', selection: '#302640', ansi: ['#1b1924','#e2778b','#91c78f','#e6c47c','#8caee8','#c398dc','#75caca','#c8c1d4','#625d70','#ef98aa','#a9d7a7','#f0d594','#a5c4f0','#d2afe8','#91dddd','#f0ebf7'], accentIndex: 5 },
  { name: 'Merlin Light', kind: 'light', bg: '#f5f1f8', fg: '#30293b', selection: '#e3d9ed', ansi: ['#e9e2ef','#b5415d','#4f8054','#987027','#416d9c','#80529b','#347d80','#5d5267','#8c8494','#a42c4b','#3c7044','#866019','#315f91','#70428d','#286e72','#30293b'], accentIndex: 5 },
  { name: 'Abyssal Trench', kind: 'dark', bg: '#06101a', fg: '#b8cdd9', selection: '#143349', ansi: ['#0e1c29','#e26a6a','#52c79a','#d4b25e','#4a90c9','#9179c9','#3fbdc9','#9db4c2','#47606f','#f18787','#74dcb2','#e6ca7f','#6dabdd','#ab95dc','#64d5df','#dcebf3'], accentIndex: 6 },
  { name: 'Basalt Shale', kind: 'dark', bg: '#151719', fg: '#d1d2d0', selection: '#303437', ansi: ['#222527','#d77b72','#8eaa83','#cfb47b','#82a7c1','#a796b7','#7eaaa6','#b4b7b5','#575c5f','#e6958c','#a7bd9d','#ddc797','#9bb9d0','#baabc8','#98bab6','#e2e3e1'], accentIndex: 4 },
  { name: 'Cathode 438', kind: 'dark', bg: '#071310', fg: '#b8e0c7', selection: '#17402d', ansi: ['#0d2119','#ff684a','#72e391','#e9d35b','#54b8a3','#ce86d6','#50d8df','#a6cdb2','#355846','#ff8970','#91f2aa','#f5e583','#74d8c1','#dda2e3','#76eaf0','#d8f1df'], accentIndex: 2 },
  { name: 'Chalk', kind: 'light', bg: '#f7f6f1', fg: '#353431', selection: '#e6e3d8', ansi: ['#eae8df','#b94a48','#56804d','#98752a','#4f7390','#80638b','#4d827e','#686760','#98958a','#a63837','#456f40','#83651e','#416781','#71547e','#3e7773','#353431'], accentIndex: 4 },
  { name: 'Cobalt Foundry', kind: 'dark', bg: '#10151c', fg: '#c2cedb', selection: '#1f3a5c', ansi: ['#1a2129','#e57373','#81b366','#d4a95f','#4f95e0','#9d85cf','#56b3c4','#a2b0be','#56626f','#ef8f8f','#9cc983','#e5c07e','#74aeec','#b5a0e0','#78cbda','#e2eaf2'], accentIndex: 4 },
  { name: 'Desert Mirage', kind: 'light', bg: '#f4ead8', fg: '#493b2e', selection: '#e7d1ad', ansi: ['#eadcc3','#b84d3f','#617b45','#a77722','#4d718f','#956081','#3c7775','#74634e','#9b8668','#a83c32','#506b39','#946719','#3e6686','#854f73','#316d6b','#493b2e'], accentIndex: 3 },
  { name: 'Midnight Tundra', kind: 'dark', bg: '#0e141b', fg: '#c9d4de', selection: '#24384a', ansi: ['#17202a','#d9707c','#7fb88a','#d8b174','#6da3cf','#a58cc7','#6fb5b8','#aebccb','#4f6272','#e88a95','#99cfa3','#e8c88f','#8abde4','#bda6dd','#8cced0','#e6eef5'], accentIndex: 4 },
  { name: 'Misty Harbor', kind: 'light', bg: '#edf2f1', fg: '#334243', selection: '#d5e2e1', ansi: ['#dfe9e8','#b85356','#58866b','#a27b43','#4b7892','#846d98','#40827f','#627677','#829391','#a84247','#4b775e','#8e6b35','#416c87','#755e89','#347572','#334243'], accentIndex: 6 },
  { name: 'Moss Canopy', kind: 'dark', bg: '#111812', fg: '#cad7c4', selection: '#2a3b2c', ansi: ['#1c271d','#d87668','#91bd77','#d0b15e','#7fa9a0','#aa8eb5','#5eaaa0','#aeb9a8','#536453','#e99383','#a7cf8e','#dfc47a','#99bdb5','#bda2c7','#7ac1b6','#e1e9dc'], accentIndex: 2 },
  { name: 'Oatmeal Library', kind: 'light', bg: '#f2eadb', fg: '#453a2d', selection: '#e5d8c1', ansi: ['#e8dcc7','#ae5147','#657c4d','#a77e31','#58748a','#8d6884','#4e7e78','#776b58','#988a73','#a7473e','#566f42','#956f25','#496b82','#805b78','#42746e','#453a2d'], accentIndex: 3 },
  { name: 'Petrol Lagoon', kind: 'dark', bg: '#0c1618', fg: '#c2d8d8', selection: '#17393d', ansi: ['#152325','#e0736e','#6cc48e','#d1b366','#5b9fc4','#9d8ccc','#3fc4b7','#a0b8b8','#4d6467','#ec8f88','#8adaa8','#e2c985','#7db8d8','#b5a7dd','#66d9cd','#dfeeee'], accentIndex: 6 },
  { name: 'Phosphor', kind: 'dark', bg: '#07130d', fg: '#b7efc4', selection: '#143922', ansi: ['#0d2114','#ef665a','#52e879','#d7d958','#45bd78','#b18ade','#41d4ad','#a9cfb1','#365846','#f48b7e','#78f598','#e8e879','#6bd694','#c3a1e8','#68e7c0','#dcf5df'], accentIndex: 2 },
  { name: 'Saffron Dusk', kind: 'dark', bg: '#1b1510', fg: '#ead7bd', selection: '#47301d', ansi: ['#292018','#e16d55','#a6b76b','#e8b64f','#c28b55','#bd7da2','#6ea9a2','#c8b69d','#665344','#ef8871','#b9c982','#f2c970','#d2a16b','#d19ab5','#84bcb4','#f2e5d2'], accentIndex: 3 },
  { name: 'Solstice', kind: 'light', bg: '#f7f1e2', fg: '#403725', selection: '#eadbb8', ansi: ['#ece1c9','#b64e3d','#657b42','#aa791e','#527790','#936081','#438079','#76694e','#9b8967','#a93e32','#566e39','#986a17','#456c85','#835274','#36736e','#403725'], accentIndex: 3 },
  { name: 'Velvet Nightfall', kind: 'dark', bg: '#17121c', fg: '#e0d3e8', selection: '#38263f', ansi: ['#241c2a','#e36f86','#8ebc85','#d9b36e','#859ee0','#c17ac8','#61b7ba','#bbaec2','#594d61','#ed8ba0','#a4ce9b','#e5c58b','#9bb0e8','#d194d7','#7ac9cb','#eee5f0'], accentIndex: 5 },
  { name: 'Winter Fjord Dark', kind: 'dark', bg: '#0d151c', fg: '#d0dde5', selection: '#203849', ansi: ['#15212a','#d67579','#78b998','#d3b36f','#5f9fc9','#9a8cc1','#59b5bd','#aebfca','#4d6472','#e58c8f','#96cdaa','#e4c58a','#82b6d8','#b3a4d1','#75cbd0','#e9f0f4'], accentIndex: 4 },
  { name: 'Wisteria Bay', kind: 'light', bg: '#f1edf5', fg: '#3e3548', selection: '#ded4e8', ansi: ['#e4ddec','#b85366','#678552','#a48138','#627ba2','#8c64a3','#4c8588','#766b7f','#978d9c','#a74459','#597846','#94742e','#536e96','#7e5796','#3c777b','#3e3548'], accentIndex: 5 }
]

function rexThemeVars(p: typeof REX_PALETTES[number]): { vars: Record<string, string>; swatches: string[] } {
  const mix = (a: string, b: string, n: number): string => {
    const x = a.slice(1).match(/../g)!.map((v) => parseInt(v, 16))
    const y = b.slice(1).match(/../g)!.map((v) => parseInt(v, 16))
    return `#${x.map((v, i) => Math.round(v + (y[i] - v) * n).toString(16).padStart(2, '0')).join('')}`
  }
  const accent = p.ansi[p.accentIndex]
  const muted = mix(p.fg, p.bg, 0.45)
  const panel = p.kind === 'dark' ? mix(p.bg, '#ffffff', 0.045) : mix(p.bg, p.fg, 0.035)
  const border = p.kind === 'dark' ? mix(p.bg, p.fg, 0.16) : mix(p.bg, p.fg, 0.12)
  const vars = paletteVars({ bg: p.bg, panel, text: p.fg, muted, accent, border, code: p.selection, quote: panel, isDark: p.kind === 'dark' })
  vars['--bg-canvas'] = p.bg
  vars['--bg-sidebar'] = p.kind === 'dark' ? mix(p.bg, '#000000', 0.11) : mix(p.bg, accent, 0.025)
  vars['--bg-elevated'] = p.selection
  vars['--canvas'] = p.bg
  vars['--paper'] = p.bg
  vars['--card-bg'] = p.bg
  vars['--panel-bg'] = p.bg
  vars['--surface-elevated'] = p.selection
  vars['--elevated'] = p.selection
  vars['--sidebar-bg'] = vars['--bg-sidebar']
  return { vars, swatches: [p.ansi[1], p.ansi[3], p.ansi[2], p.ansi[6], p.ansi[4], p.ansi[5], accent] }
}

for (const p of REX_PALETTES) {
  const id = p.name.replace(/[^a-z0-9]+/gi, '').replace(/^./, (c) => c.toLowerCase())
  const palette = rexThemeVars(p)
  THEMES.push({ id, label: p.name, kind: p.kind, vars: palette.vars, swatches: palette.swatches })
}

export const DEFAULT_THEME = 'octarineDark'

export type ResolvedTheme = ThemeDef & { kind: 'light' | 'dark' }

/** Older ids stay readable so a saved theme never resets unexpectedly. */
const LEGACY_IDS: Record<string, string> = {
  octarineLight: 'warmPaperLight'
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
    '--glass': rgba(panel, isDark ? 0.82 : 0.84),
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
