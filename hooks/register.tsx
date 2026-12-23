import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Shades of purple, by day and by night.
const { theme, problems } = makeColors({
  label: 'Violet',
  roles: {
    accent: '#7c3aed',
    danger: '#b33a5c',
    success: '#4e8d6a',
    warning: '#a8761f',
    pro: '#9b59b6',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f1eafb',
        'surface-1': '#f7f2fd',
        'surface-2': '#fdfbfe',
        'text-primary': '#241b36',
        'text-secondary': '#4a3b63',
        'text-muted': '#6f5f8a',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#140e1f',
        'surface-1': '#1c1430',
        'surface-2': '#251a3d',
        'surface-3': '#2f2250',
        'text-primary': '#f1ecfa',
        'text-secondary': '#d4c7ec',
        'text-muted': '#ab9bc9',
      },
    },
  },
})

// A quiet, low drone with a soft bell on turn completion, kept sparse since it
// plays for hours beside someone's work.
const SOUND = {
  ambience: {
    layers: [
      { wave: 'pink', drone: true, gain: 0.1 },
      {
        wave: 'sine',
        drone: true,
        notes: ['C3'],
        gain: 0.08,
        filter: { type: 'lowpass', hz: 700 },
      },
    ],
    reverb: 0.2,
  },
  cues: {
    send: { layers: [{ wave: 'sine', notes: ['C5'], gain: 0.18, release: 0.15 }] },
    done: { layers: [{ wave: 'bell', notes: ['E5', 'G5', 'C6'], step: 0.08, gain: 0.25 }] },
  },
} as const

const LOOK: ThemeSetArgs = { colors: theme, sound: SOUND }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    try {
      const set = await $.theme.set(LOOK)

      if (!set.isDrawn) {
        $.ui.status(set.reason)
      }
    } catch {
      // An older build refuses `sound`; fall back to the colors alone.
      const set = await $.theme.set({ colors: theme })

      if (!set.isDrawn) {
        $.ui.status(set.reason)
      }
    }

    return next(e)
  })
}
