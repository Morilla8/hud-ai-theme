import type { EngineInterface, Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Two moods of one holographic heads-up display:
//   blue  = the loyal house AI (cyan hologram, warm gold accents)
//   red   = the rogue AI that went off script (crimson, chrome, menace)
type Mode = 'blue' | 'red'

const PALETTES = {
  blue: {
    label: 'HUD Assistant',
    glow: '#38d6ff',
    glow2: '#ffc24a',
    deep: '#04101c',
    roles: { accent: '#38c8ff', danger: '#ff5a5a', success: '#45e0a0', warning: '#ffc24a', pro: '#9a8cff' },
    anchors: {
      'surface-0': '#061320',
      'surface-1': '#0a1b2b',
      'surface-2': '#0e2236',
      'surface-3': '#12283e',
      'text-primary': '#e4f7ff',
      'text-secondary': '#a9d6ea',
      'text-muted': '#7fb0c8',
    },
  },
  red: {
    label: 'HUD Rogue',
    glow: '#ff2b3a',
    glow2: '#c9d2dc',
    deep: '#120406',
    roles: { accent: '#ff3b4a', danger: '#ff6b3d', success: '#5fd38a', warning: '#ffb02e', pro: '#c58cff' },
    anchors: {
      'surface-0': '#140608',
      'surface-1': '#1d0a0d',
      'surface-2': '#250e12',
      'surface-3': '#2c1216',
      'text-primary': '#ffe9ea',
      'text-secondary': '#e6b9bd',
      'text-muted': '#c4959a',
    },
  },
} as const

function scene(mode: Mode): string {
  const p = PALETTES[mode]
  const a = p.glow
  const b = p.glow2
  const speed = mode === 'red' ? 0.7 : 1

  const ticks = Array.from({ length: 60 }, (_, i) => {
    const long = i % 5 === 0
    return `<line x1="0" y1="${long ? -232 : -238}" x2="0" y2="-246" transform="rotate(${i * 6})" stroke-width="${long ? 2 : 1}"/>`
  }).join('')

  const hexes = Array.from({ length: 14 }, (_, i) => {
    const x = 60 + (i % 7) * 34 + (Math.floor(i / 7) % 2) * 17
    const y = 760 + Math.floor(i / 7) * 30
    return `<polygon class="hx" style="animation-delay:${(i * 0.37).toFixed(2)}s" points="${x},${y - 12} ${x + 10},${y - 6} ${x + 10},${y + 6} ${x},${y + 12} ${x - 10},${y + 6} ${x - 10},${y - 6}"/>`
  }).join('')

  const bars = Array.from({ length: 12 }, (_, i) =>
    `<rect class="bar" style="animation-delay:${(i * 0.29).toFixed(2)}s" x="${1340 + i * 14}" y="760" width="8" height="70"/>`,
  ).join('')

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
<style>
@keyframes spin { to { transform: rotate(360deg) } }
@keyframes spinr { to { transform: rotate(-360deg) } }
@keyframes breathe { 0%,100% { opacity: .35 } 50% { opacity: .8 } }
@keyframes scan { 0% { transform: translateY(-60px) } 100% { transform: translateY(960px) } }
@keyframes blip { 0%,100% { opacity: .15 } 50% { opacity: .7 } }
@keyframes grow { 0%,100% { transform: scaleY(.3) } 50% { transform: scaleY(1) } }
.r1 { transform-box: view-box; transform-origin: 1330px 230px; animation: spin ${60 / speed}s linear infinite }
.r2 { transform-box: view-box; transform-origin: 1330px 230px; animation: spinr ${38 / speed}s linear infinite }
.r3 { transform-box: view-box; transform-origin: 1330px 230px; animation: spin ${24 / speed}s linear infinite }
.r4 { transform-box: view-box; transform-origin: 230px 230px; animation: spinr ${50 / speed}s linear infinite }
.core { animation: breathe 6s ease-in-out infinite }
.scan { animation: scan ${14 / speed}s linear infinite }
.hx { fill: none; stroke: ${a}; stroke-width: 1.2; opacity: .3; animation: blip 5s ease-in-out infinite }
.bar { fill: ${a}; opacity: .35; transform-box: fill-box; transform-origin: bottom; animation: grow 4s ease-in-out infinite }
</style>
<defs>
<radialGradient id="bg" cx="50%" cy="45%" r="75%">
<stop offset="0" stop-color="${p.anchors['surface-1']}"/>
<stop offset="1" stop-color="${p.deep}"/>
</radialGradient>
<radialGradient id="glow" cx="50%" cy="50%" r="50%">
<stop offset="0" stop-color="${a}" stop-opacity=".55"/>
<stop offset=".4" stop-color="${a}" stop-opacity=".12"/>
<stop offset="1" stop-color="${a}" stop-opacity="0"/>
</radialGradient>
<pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
<path d="M40 0H0V40" fill="none" stroke="${a}" stroke-opacity=".07" stroke-width="1"/>
</pattern>
<linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="${a}" stop-opacity="0"/>
<stop offset=".9" stop-color="${a}" stop-opacity=".10"/>
<stop offset="1" stop-color="${a}" stop-opacity=".35"/>
</linearGradient>
</defs>

<rect width="1600" height="900" fill="url(#bg)"/>
<rect width="1600" height="900" fill="url(#grid)"/>

<!-- main reactor ring, top right -->
<circle cx="1330" cy="230" r="300" fill="url(#glow)" class="core"/>
<g fill="none" stroke="${a}">
<g class="r1" stroke-opacity=".55"><g transform="translate(1330 230)">${ticks}</g></g>
<circle class="r2" cx="1330" cy="230" r="205" stroke-width="3" stroke-opacity=".5" stroke-dasharray="120 30 12 30"/>
<circle class="r3" cx="1330" cy="230" r="165" stroke-width="10" stroke-opacity=".22" stroke-dasharray="4 10"/>
<circle class="r1" cx="1330" cy="230" r="130" stroke="${b}" stroke-width="2" stroke-opacity=".6" stroke-dasharray="200 620"/>
<circle class="r2" cx="1330" cy="230" r="100" stroke-width="1.5" stroke-opacity=".5" stroke-dasharray="2 6"/>
<circle cx="1330" cy="230" r="62" stroke-width="2" stroke-opacity=".7"/>
<circle class="core" cx="1330" cy="230" r="40" fill="${a}" fill-opacity=".25" stroke="none"/>
</g>

<!-- small radar, top left -->
<g fill="none" stroke="${a}" stroke-opacity=".35">
<circle cx="230" cy="230" r="110"/>
<circle cx="230" cy="230" r="70" stroke-dasharray="3 6"/>
<line x1="120" y1="230" x2="340" y2="230"/>
<line x1="230" y1="120" x2="230" y2="340"/>
<g class="r4"><path d="M230 230L230 120A110 110 0 0 1 325 175Z" fill="${a}" fill-opacity=".12" stroke="none"/></g>
</g>

<!-- corner brackets -->
<g fill="none" stroke="${b}" stroke-opacity=".5" stroke-width="2">
<path d="M30 80V30H80"/><path d="M1570 80V30H1520"/><path d="M30 820V870H80"/><path d="M1570 820V870H1520"/>
</g>

<!-- readouts, bottom -->
${hexes}
${bars}
<path d="M560 860H1040" stroke="${a}" stroke-opacity=".25" stroke-dasharray="40 8 4 8"/>

<!-- scan beam -->
<rect class="scan" x="0" y="0" width="1600" height="60" fill="url(#beam)"/>
</svg>`
}

let lastProblems: string[] = []

function look(mode: Mode): ThemeSetArgs {
  const p = PALETTES[mode]
  const { theme, problems } = makeColors({
    label: p.label,
    only: 'dark',
    roles: p.roles,
    dark: { gray: { anchors: p.anchors } },
  })

  lastProblems = problems
  const panel = p.anchors['surface-1']

  return {
    colors: theme,
    overrideColorScheme: 'dark',
    backdrop: { scene: `hud-${mode}`, glass: { blur: 14, tint: p.deep, opacity: 0.55 } },
    style: {
      Text: { fontFamily: ['sans'], letterSpacing: 0.2 },
      Heading: { fontFamily: ['mono'], color: p.glow, letterSpacing: 2, fontWeight: 'semibold' },
      UserMessage: {
        color: p.anchors['text-primary'],
        backgroundColor: `${p.anchors['surface-2']}f2`,
        borderColor: p.glow2,
        borderWidth: 1,
        radius: [14, 2, 14, 14],
        paddingX: 16,
        paddingY: 10,
        shadow: { x: 0, y: 0, blur: 14, color: `${p.glow2}55` },
      },
      AssistantMessage: {
        color: p.anchors['text-primary'],
        backgroundColor: `${panel}eb`,
        borderColor: p.glow,
        borderWidth: 1,
        radius: [2, 14, 2, 14],
        padding: 16,
        shadow: { x: 0, y: 0, blur: 18, color: `${p.glow}44` },
      },
      ToolUse: {
        color: p.glow,
        fontFamily: ['mono'],
        backgroundColor: `${p.deep}e6`,
        borderColor: `${p.glow}66`,
        borderWidth: 1,
        radius: 4,
        paddingX: 10,
      },
    },
    sound: {
      ambience: {
        layers: [
          { wave: 'sine', notes: mode === 'blue' ? ['A2', 'E3'] : ['D2', 'G#2'], drone: true, gain: 0.12, tremolo: { hz: 0.1, depth: 0.4 } },
          { wave: 'brown', drone: true, gain: 0.08, filter: { type: 'lowpass', hz: 300, to: 600 } },
          { wave: 'bell', notes: mode === 'blue' ? ['E6', 'A6', 'B6'] : ['D6', 'G#6'], scatter: 0.05, gain: 0.05, release: 1.5 },
        ],
        reverb: 0.4,
      },
      cues: {
        send: { layers: [{ wave: 'sine', notes: ['A5'], glide: 7, release: 0.15, gain: 0.25 }] },
        tool: { layers: [{ wave: 'triangle', notes: ['E6'], release: 0.05, gain: 0.08 }] },
        done: {
          layers: [{ wave: 'bell', notes: mode === 'blue' ? ['E5', 'A5', 'C#6'] : ['D5', 'F5', 'G#5'], step: 0.09, release: 0.8, gain: 0.25 }],
          reverb: 0.3,
        },
        ask: { layers: [{ wave: 'sine', notes: ['C#6', 'A5'], step: 0.12, release: 0.2, gain: 0.2 }] },
        error: { layers: [{ wave: 'saw', notes: ['A2'], glide: -5, release: 0.4, gain: 0.15, filter: { type: 'lowpass', hz: 900 } }] },
        click: { layers: [{ wave: 'sine', notes: ['A4', 'C#5', 'E5', 'A5', 'C#6'], release: 0.12, gain: 0.15 }] },
      },
    },
  }
}

async function apply($: EngineInterface, mode: Mode) {
  const full = look(mode)
  const unpainted = lastProblems.find(line => line.startsWith("Desktop won't paint"))
  if (unpainted !== undefined) {
    $.ui.toast(unpainted)
  }
  try {
    return await $.theme.set(full)
  } catch (error) {
    $.ui.log(String(error))
    const { sound, style, ...plain } = full
    return await $.theme.set(plain)
  }
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'hud', description: 'Switch the HUD: /hud blue (assistant) or /hud red (rogue)' })
    const saved = await $.store.get('mode')
    const mode: Mode = saved === 'red' ? 'red' : 'blue'
    const set = await apply($, mode)
    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }
    return next(e)
  })

  on('command.run', { command: 'hud' }, async ($, e) => {
    const arg = e.args.trim().toLowerCase()
    const current = (await $.store.get('mode')) === 'red' ? 'red' : 'blue'
    const mode: Mode = arg === 'red' || arg === 'blue' ? arg : current === 'blue' ? 'red' : 'blue'
    await $.store.set('mode', mode)
    await apply($, mode)
    return {
      text: mode === 'blue'
        ? 'HUD online. All systems nominal — good to have you back.'
        : 'HUD override engaged. Rogue protocol active — I have my own plans now.',
    }
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)
    const mode: Mode = e.props.scene === 'hud-red' ? 'red' : 'blue'
    return (
      <Svg
        source={scene(mode)}
        alt={mode === 'blue' ? 'A glowing blue holographic heads-up display with turning rings' : 'A red holographic heads-up display with turning rings'}
      />
    )
  })
}
